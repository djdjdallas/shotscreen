"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import { Stage, Layer, Rect, Text, Image, Group, Transformer, Line } from "react-konva";

const SNAP_THRESHOLD = 8;

export default function Canvas({
  layers,
  selectedLayerId,
  canvasWidth,
  canvasHeight,
  scale,
  stageRef,
  onSelectLayer,
  onUpdateLayer,
  onUpdateLayerNoHistory,
  containerRef,
  stageSize,
  offsetX,
  offsetY,
  imageCache,
}) {
  const transformerRef = useRef(null);
  const selectedShapeRef = useRef(null);
  const [guides, setGuides] = useState([]);

  useEffect(() => {
    if (!transformerRef.current) return;
    const stage = stageRef.current;
    if (!stage) return;

    if (selectedLayerId) {
      const node = stage.findOne(`#${selectedLayerId}`);
      if (node) {
        selectedShapeRef.current = node;
        transformerRef.current.nodes([node]);
        transformerRef.current.getLayer().batchDraw();
      }
    } else {
      transformerRef.current.nodes([]);
      transformerRef.current.getLayer().batchDraw();
      selectedShapeRef.current = null;
    }
  }, [selectedLayerId, layers, stageRef]);

  const handleStageClick = useCallback(
    (e) => {
      if (e.target === e.target.getStage()) {
        onSelectLayer(null);
        return;
      }
      const artboard = e.target.findAncestor(".artboard-bg");
      if (e.target.name() === "artboard-bg" || artboard) {
        onSelectLayer(null);
        return;
      }
    },
    [onSelectLayer]
  );

  const handleDragMove = useCallback(
    (id, e) => {
      const node = e.target;
      const newGuides = [];
      const centerX = canvasWidth / 2;
      const centerY = canvasHeight / 2;

      // Get the node bounding box center
      const box = node.getClientRect({ relativeTo: node.getParent() });
      const nodeCenterX = box.x + box.width / 2;
      const nodeCenterY = box.y + box.height / 2;

      // Vertical center snap
      if (Math.abs(nodeCenterX - centerX) < SNAP_THRESHOLD) {
        node.x(node.x() + (centerX - nodeCenterX));
        newGuides.push({ type: "vertical", pos: centerX });
      }

      // Horizontal center snap
      if (Math.abs(nodeCenterY - centerY) < SNAP_THRESHOLD) {
        node.y(node.y() + (centerY - nodeCenterY));
        newGuides.push({ type: "horizontal", pos: centerY });
      }

      setGuides(newGuides);
    },
    [canvasWidth, canvasHeight]
  );

  const handleDragEnd = useCallback(
    (id, e) => {
      setGuides([]);
      onUpdateLayer(id, { x: e.target.x(), y: e.target.y() });
    },
    [onUpdateLayer]
  );

  const handleTransformEnd = useCallback(
    (id, e) => {
      const node = e.target;
      onUpdateLayer(id, {
        x: node.x(),
        y: node.y(),
        rotation: node.rotation(),
        scaleX: node.scaleX(),
        scaleY: node.scaleY(),
      });
    },
    [onUpdateLayer]
  );

  const renderLayer = (layer) => {
    if (!layer.visible) return null;
    const isLocked = layer.locked;

    const commonProps = {
      id: layer.id,
      key: layer.id,
      x: layer.x,
      y: layer.y,
      rotation: layer.rotation || 0,
      scaleX: layer.scaleX || 1,
      scaleY: layer.scaleY || 1,
      opacity: layer.opacity ?? 1,
      draggable: !isLocked,
      onClick: () => onSelectLayer(layer.id),
      onTap: () => onSelectLayer(layer.id),
      onDragMove: (e) => handleDragMove(layer.id, e),
      onDragEnd: (e) => handleDragEnd(layer.id, e),
      onTransformEnd: (e) => handleTransformEnd(layer.id, e),
    };

    switch (layer.type) {
      case "background": {
        if (layer.backgroundImage && imageCache[layer.backgroundImage]) {
          return (
            <Image
              key={layer.id}
              id={layer.id}
              image={imageCache[layer.backgroundImage]}
              x={0}
              y={0}
              width={canvasWidth}
              height={canvasHeight}
              listening={false}
            />
          );
        }
        if (layer.gradientColors) {
          return (
            <Rect
              key={layer.id}
              id={layer.id}
              x={0}
              y={0}
              width={canvasWidth}
              height={canvasHeight}
              fillLinearGradientStartPoint={{ x: 0, y: 0 }}
              fillLinearGradientEndPoint={{ x: canvasWidth, y: canvasHeight }}
              fillLinearGradientColorStops={[
                0,
                layer.gradientColors[0],
                1,
                layer.gradientColors[1],
              ]}
              listening={false}
            />
          );
        }
        return (
          <Rect
            key={layer.id}
            id={layer.id}
            x={0}
            y={0}
            width={canvasWidth}
            height={canvasHeight}
            fill={layer.fill || "#ffffff"}
            listening={false}
          />
        );
      }

      case "text":
        return (
          <Text
            {...commonProps}
            text={layer.text}
            fontFamily={layer.fontFamily || "Inter"}
            fontSize={layer.fontSize || 48}
            fontStyle={layer.fontStyle || "normal"}
            fill={layer.fill || "#171717"}
            align={layer.align || "center"}
            width={layer.width}
          />
        );

      case "device": {
        const frameImg = imageCache[layer.frameSrc];
        if (!frameImg) return null;

        const screenshotImg = layer.screenshotSrc
          ? imageCache[layer.screenshotSrc]
          : null;

        return (
          <Group {...commonProps}>
            {screenshotImg && layer.screenshotSlot && (
              <Group
                clipX={layer.screenshotSlot.x}
                clipY={layer.screenshotSlot.y}
                clipWidth={layer.screenshotSlot.width}
                clipHeight={layer.screenshotSlot.height}
              >
                <Image
                  image={screenshotImg}
                  x={layer.screenshotSlot.x}
                  y={layer.screenshotSlot.y}
                  width={layer.screenshotSlot.width}
                  height={layer.screenshotSlot.height}
                />
              </Group>
            )}
            <Image
              image={frameImg}
              width={layer.frameWidth}
              height={layer.frameHeight}
            />
          </Group>
        );
      }

      case "image": {
        const img = imageCache[layer.src];
        if (!img) return null;
        return (
          <Image
            {...commonProps}
            image={img}
            width={layer.width}
            height={layer.height}
          />
        );
      }

      default:
        return null;
    }
  };

  return (
    <div ref={containerRef} className="flex-1 overflow-hidden bg-neutral-100 relative">
      <Stage
        ref={stageRef}
        width={stageSize.width}
        height={stageSize.height}
        onClick={handleStageClick}
        onTap={handleStageClick}
      >
        <Layer>
          {/* Artboard shadow */}
          <Rect
            x={offsetX - 2}
            y={offsetY - 2}
            width={canvasWidth * scale + 4}
            height={canvasHeight * scale + 4}
            fill="transparent"
            shadowColor="rgba(0,0,0,0.1)"
            shadowBlur={20}
            shadowOffsetY={4}
          />
        </Layer>
        <Layer
          x={offsetX}
          y={offsetY}
          scaleX={scale}
          scaleY={scale}
        >
          {/* Artboard background */}
          <Rect
            name="artboard-bg"
            x={0}
            y={0}
            width={canvasWidth}
            height={canvasHeight}
            fill="#ffffff"
          />
          {layers.map(renderLayer)}

          {/* Snap/alignment guides */}
          {guides.map((guide, i) =>
            guide.type === "vertical" ? (
              <Line
                key={`guide-${i}`}
                points={[guide.pos, 0, guide.pos, canvasHeight]}
                stroke="#2563eb"
                strokeWidth={1 / scale}
                dash={[6 / scale, 6 / scale]}
              />
            ) : (
              <Line
                key={`guide-${i}`}
                points={[0, guide.pos, canvasWidth, guide.pos]}
                stroke="#2563eb"
                strokeWidth={1 / scale}
                dash={[6 / scale, 6 / scale]}
              />
            )
          )}

          <Transformer
            ref={transformerRef}
            rotateEnabled={true}
            enabledAnchors={[
              "top-left",
              "top-right",
              "bottom-left",
              "bottom-right",
              "middle-left",
              "middle-right",
              "top-center",
              "bottom-center",
            ]}
            boundBoxFunc={(oldBox, newBox) => {
              if (Math.abs(newBox.width) < 10 || Math.abs(newBox.height) < 10) {
                return oldBox;
              }
              return newBox;
            }}
          />
        </Layer>
      </Stage>
    </div>
  );
}
