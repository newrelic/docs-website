import React from 'react';
import KrNav from './KrNav';
import JpNav from './JpNav';
import EsNav from './EsNav';
import PtNav from './PtNav';
import EnNav from './EnNav';
import FrNav from './FrNav';
import StyleGuideNav from './StyleGuideNav';
import KbNav from './KbNav';

const RootNavigation = ({ locale, className, isStyleGuide, isKb }) => {
  const LOCALIZED_NAVS = {
    kr: <KrNav className={className} />,
    jp: <JpNav className={className} />,
    en: <EnNav className={className} />,
    es: <EsNav className={className} />,
    pt: <PtNav className={className} />,
    fr: <FrNav className={className} />,
  };
  if (isKb) {
    return <KbNav className={className} />;
  }
  if (isStyleGuide) {
    return <StyleGuideNav className={className} />;
  }
  return LOCALIZED_NAVS[locale] || <EnNav className={className} />;
};

export default RootNavigation;
