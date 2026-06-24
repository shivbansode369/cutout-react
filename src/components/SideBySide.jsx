export default function SideBySide({ beforeSrc, afterSrc, afterBackgroundStyle }) {
  return (
    <div className="side-by-side">
      <div className="side-pane">
        <span className="compare-tag before-tag">Before</span>
        <div className="side-frame side-frame-before">
          <img src={beforeSrc} alt="Original image" />
        </div>
      </div>

      <div className="side-pane">
        <span className="compare-tag after-tag">After</span>
        <div className="side-frame side-frame-after" style={afterBackgroundStyle}>
          <img src={afterSrc} alt="Background removed" />
        </div>
      </div>
    </div>
  );
}
