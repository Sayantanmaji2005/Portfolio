const VARIANT_CLASSES = {
  nav: {
    wrapper: 'gap-1.5 sm:gap-2',
    redBox: 'px-1.5 sm:px-2 py-[3px] sm:py-1',
    bar: 'h-[2px]',
    gapY: 'my-[1.5px]',
    text: 'text-[17px] sm:text-[20px] xl:text-[21px] leading-[0.86]',
  },
  footer: {
    wrapper: 'gap-2.5 sm:gap-3',
    redBox: 'px-3 sm:px-3.5 py-1 sm:py-1.5',
    bar: 'h-[3px] sm:h-[3.5px]',
    gapY: 'my-[2px] sm:my-[3px]',
    text: 'text-[34px] sm:text-[44px] leading-[0.85]',
  },
  display: {
    wrapper: 'gap-[0.22em] whitespace-nowrap',
    redBox: 'px-[0.24em] py-[0.11em]',
    bar: 'h-[0.075em]',
    gapY: 'my-[0.045em]',
    text: 'leading-[0.84]',
    rootStyle: { fontSize: 'clamp(2.5rem, 12.5vw, 13rem)' },
  },
};

const MarvelNameLogo = ({ variant = 'nav', logoRef }) => {
  const styles = VARIANT_CLASSES[variant] || VARIANT_CLASSES.nav;

  return (
    <span
      ref={logoRef}
      style={styles.rootStyle}
      className={`inline-flex items-stretch select-none group-hover:opacity-90 transition-opacity ${styles.wrapper}`}
    >
      <span className={`flex items-center justify-center bg-[#E62429] ${styles.redBox}`}>
        <span
          className={`uppercase text-white tracking-[-0.02em] ${styles.text}`}
          style={{ fontFamily: "'Anton', 'Impact', 'Arial Black', sans-serif" }}
        >
          SAYANTAN
        </span>
      </span>

      <span className="flex flex-col justify-between items-stretch">
        <span className={`block w-full bg-[#050505] ${styles.bar}`} />
        <span
          className={`uppercase text-[#050505] tracking-[0.04em] ${styles.gapY} ${styles.text}`}
          style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}
        >
          MAJI
        </span>
        <span className={`block w-full bg-[#050505] ${styles.bar}`} />
      </span>
    </span>
  );
};

export default MarvelNameLogo;
