import { useEffect, useRef, useState } from "react";
import map from "./assets/Political-World-Map-3360.jpg";

function App() {
  const [scale, setScale] = useState(1);
  const [dragging, setDragging] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const imgRef = useRef(null);
  const containerRef = useRef(null);
  const startRef = useRef({ x: 0, y: 0 });
  function handlePointerDown(e) {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    startRef.current = {
      x: e.clientX - pos.x,
      y: e.clientY - pos.y,
    };
  }
  //Clamp position
  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  useEffect(() => {
    if (scale <= 1) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDragging(false);
      setPos({ x: 0, y: 0 });
    }
  }, [scale]);
  function handlePointerMove(e) {
    //try {
    //  e.currentTarget.releasePointerCapture(e.pointerId);
    //} catch (err) {
    // ignore if releasePointerCapture not available
    //}
    if (scale <= 1) return;
    if (!dragging) return;
    //clamp function starts from here
    const container = containerRef.current;
    const img = imgRef.current;
    if (!container || !img) return;

    const containerRect = container.getBoundingClientRect();
    const imgRect = img.getBoundingClientRect();

    const scaledWidth = imgRect.width * scale;
    const scaledHeight = imgRect.height * scale;

    const maxX = (scaledWidth - containerRect.width) / 2;
    const maxY = (scaledHeight - containerRect.height) / 2;

    const nextX = e.clientX - startRef.current.x;
    const nextY = e.clientY - startRef.current.y;
    setPos({
      x: clamp(nextX, -maxX, maxX),
      y: clamp(nextY, -maxY, maxY),
    });
  }
  function handlePointerUp() {
    setDragging(false);
  }
  function handleZoomIn() {
    setScale((prev) => (prev < 9.8 ? prev + 0.2 : prev));
  }
  function handleZoomOut() {
    //instead of 0.4 here I is used 0.39 to avoid zoom out fraction bug.
    setScale((prev) => (prev > 0.39 ? prev - 0.2 : prev));
    //use only if you want the image go to it's original position when zooming out
    //setPos({ x: 0, y: 0 });
  }
  function zoomPercentage() {
    const percentage = scale * 100;
    return percentage.toFixed(0) + "%";
  }

  useEffect(() => {
    function handleKeyDown(e) {
      // prevent browser zoom (Ctrl + / -)
      if (e.ctrlKey || e.metaKey) return;

      if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        handleZoomIn();
      }

      if (e.key === "-" || e.key === "_") {
        e.preventDefault();
        handleZoomOut();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <div
        style={{
          textAlign: "center",
          marginTop: "20px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div>
          <button onClick={handleZoomIn} disabled={scale >= 9.8}>
            Zoom In
          </button>
          <button onClick={handleZoomOut} disabled={scale <= 0.39}>
            Zoom Out
          </button>
        </div>

        <div
          ref={containerRef}
          style={{
            margin: "20px auto",
            position: "relative",
            overflow: "hidden",
            height: "80vh",
            width: "80vw",
            border: "1px solid #ccc",
            cursor: dragging ? "grabbing" : "grab",
            touchAction: "none", // important for touch devices (prevents scrolling while dragging)
            userSelect: "none",
          }}
        >
          <img
            ref={imgRef}
            src={map}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onDragStart={(e) => e.preventDefault()}
            draggable={false}
            alt="World Map"
            style={{
              transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})`,
              transition: dragging ? "none" : "transform 0.3s ease",
              transformOrigin: "center center",
              objectFit: "contain",
              height: "100%",
              width: "100%",
            }}
          />
        </div>
        <h2>{zoomPercentage()}</h2>
      </div>
    </>
  );
}

export default App;
