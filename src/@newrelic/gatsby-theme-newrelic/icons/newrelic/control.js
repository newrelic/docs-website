import React from 'react';
import PropTypes from 'prop-types';
import { css } from '@emotion/react';
import SVG from '@newrelic/gatsby-theme-newrelic/src/components/SVG';

// HARDWARE_AND_SOFTWARE__SOFTWARE__CONTROL from the NR1 icon set
const ControlIcon = (props) => (
  <SVG
    {...props}
    viewBox="0 0 16 16"
    css={css`
      fill: currentColor;
    `}
  >
    <path
      fillRule="evenodd"
      d="M10 8.5c.932 0 1.712.638 1.935 1.5H13.5a.5.5 0 010 1h-1.565a1.999 1.999 0 01-3.87 0H2.5a.5.5 0 010-1h5.565A1.999 1.999 0 0110 8.5zm0 1a1 1 0 100 2 1 1 0 000-2zM6 3.5c.932 0 1.712.638 1.935 1.5H13.5a.5.5 0 010 1H7.935a1.999 1.999 0 01-3.87 0H2.5a.5.5 0 010-1h1.565A1.999 1.999 0 016 3.5zm0 1a1 1 0 100 2 1 1 0 000-2z"
      clipRule="evenodd"
    />
    <path
      fillRule="evenodd"
      d="M14 1a2 2 0 012 2v10a2 2 0 01-2 2H2a2 2 0 01-1.99-1.796L0 13V3a2 2 0 012-2h12zM2 2a1 1 0 00-1 1v10a1 1 0 001 1h12a1 1 0 001-1V3a1 1 0 00-1-1H2z"
      clipRule="evenodd"
    />
  </SVG>
);

ControlIcon.propTypes = {
  size: PropTypes.string,
};

export default ControlIcon;
