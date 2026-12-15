function CustomCursor({ cursorRef }) {
  return <div ref={cursorRef} aria-hidden="true" className="cursor-ring hidden md:block" />;
}

export default CustomCursor;
