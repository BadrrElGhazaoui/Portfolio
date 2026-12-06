import { styles } from "../styles";

const StarWrapper = (Component, idName) =>
  function HOC({ anchorId = idName } = {}) {
    return (
      <section
        className={`${styles.padding} max-w-7xl mx-auto relative z-0 section-rendering`}
      >
        {anchorId && (
          <span className='hash-span' id={anchorId}>
            &nbsp;
          </span>
        )}

        <Component />
      </section>
    );
  };

export default StarWrapper;