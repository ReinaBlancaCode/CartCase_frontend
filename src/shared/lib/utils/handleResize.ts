type TScreenType = 'mobile' | 'tablet' | 'desktop' | '';

export const handleResize = (): TScreenType => {
  const w = window.innerWidth;
  let newScreenOption: TScreenType = '';

  switch (true) {
    case w <= 767:
      newScreenOption = 'mobile';
      break;
    case w <= 1023 && w > 767:
      newScreenOption = 'tablet';
      break;
    case w > 1023:
      newScreenOption = 'desktop';
      break;
    default:
      newScreenOption = 'desktop';
  }
  return newScreenOption;
};
