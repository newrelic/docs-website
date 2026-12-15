import {
  ExternalLink,
  Link,
  MDXLink,
  MDX,
  MarkdownContainer,
  Tabs,
  SideBySide,
  Side,
} from '@newrelic/gatsby-theme-newrelic';
import { css } from '@emotion/react';
import { useMDXComponents } from '@mdx-js/react';
import cx from 'classnames';

import { DocTile, DocTiles } from './DocTile';
import DeveloperIcons from './DeveloperIcons';
import EolPage from './EolPage';
import FunctionDefinition from './FunctionDefinition';
import HeaderLink from './HeaderLink';
import LandingPageHero, { HeroContent } from './LandingPageHero';
import LandingPageTile from './LandingPageTile';
import LandingPageTileGrid from './LandingPageTileGrid';
import InlineSignup from './InlineSignup';
import InlinePopover from './InlinePopover';
import InstallFeedback from './InstallFeedback';
import MDXButton from './MDXButton';
import MDXButtonGroup from './MDXButtonGroup';
import ContributorNote from './ContributorNote';
import MDXTechTileGrid from './MDXTechTileGrid';
import OptionReference from './OptionReference';
import OtelConfig from './OtelConfig';
import PropTypes from 'prop-types';
import React, { useMemo } from 'react';
import TechTile from './TechTile';
import UserJourneyControls from './UserJourneyControls';
import WhatsNextTile from './WhatsNextTile';
import TypeDefReference from './TypeDefReference';

// Images open full size in a new tab, except a TechTile icon (insideLink),
// which is already inside the tile's link: links can't nest.
const ImageLink = ({ insideLink, src, children }) =>
  insideLink ? (
    <span style={{ display: 'inline-block' }}>{children}</span>
  ) : (
    <a
      href={src}
      target="_blank"
      rel="noreferrer"
      style={{ display: 'inline-block' }}
    >
      {children}
    </a>
  );

const defaultComponents = {
  a: (props) => <MDXLink {...props} displayExternalIcon />,
  img: (props) =>
    props.style || props.variant === 'TechTile' ? (
      <img
        width={props.width ? props.width : 'inherit'}
        src={props.src}
        // this prevents images from stretching when the width is set to a percent value
        className={cx(props.className, props.width && 'unbound')}
        alt={props.alt ? props.alt : 'Docs site'}
        title={props.title}
        style={
          props.style
            ? { ...props.style, margin: '0 0.25rem' }
            : { margin: '0 0.25rem' }
        }
      />
    ) : (
      <span
        style={{
          position: 'relative',
          display: 'block',
          textAlign: 'center',
          margin: '1em 0',
        }}
      >
        <ImageLink insideLink={props.insideLink} src={props.src}>
          <img
            width={props.width ? props.width : 'auto'}
            src={props.src}
            alt={props.alt ? props.alt : 'Docs site'}
            title={props.title}
            style={
              props.style
                ? {
                    ...props.style,
                    borderRadius: '0.25rem',
                    maxWidth: '100%',
                    margin: '0 0.25rem',
                  }
                : {
                    borderRadius: '0.25rem',
                    maxWidth: '100%',
                    margin: '0 0.25rem',
                  }
            }
            loading="lazy"
          />
        </ImageLink>
      </span>
    ),
  // Replaces animated GIFs. Behavior attributes (autoPlay, loop, playsInline)
  // are authored in the MDX; this only adds <img>-like layout. The clips have
  // no audio, so `muted` is fixed here and no caption track is needed.
  // `controls` lets readers pause the loop (WCAG 2.2.2) and start it where
  // autoplay is blocked, such as iOS Low Power Mode.
  // `width` is a CSS length here because <video width> only accepts pixels.
  video: ({ width, ...props }) => (
    <video
      {...props}
      muted
      controls
      style={{
        display: 'block',
        margin: '1em auto',
        maxWidth: '100%',
        height: 'auto',
        borderRadius: '0.25rem',
        width,
      }}
    />
  ),
  DocTile: (props) => (
    <DocTile
      css={css`
        margin: 1rem 0;
      `}
      {...props}
    >
      {props.children}
    </DocTile>
  ),
  DocTiles,
  ExternalLink: (props) => (
    <ExternalLink {...props} onClick={(e) => e.stopPropagation()} />
  ),
  FunctionDefinition,
  HeaderLink,
  HeroContent,
  LandingPageHero,
  LandingPageTile,
  LandingPageTileGrid,
  OptionReference,
  TechTile,
  TechTileGrid: MDXTechTileGrid,
  Button: MDXButton,
  ButtonLink: (props) => <MDXButton as={Link} {...props} />,
  ButtonGroup: MDXButtonGroup,
  DNT: ({ children }) => <>{children}</>, // DoNotTranslate component
  CONTRIBUTOR_NOTE: ContributorNote,
  Tabs: Tabs,
  TabsBar: Tabs.Bar,
  TabsBarItem: Tabs.BarItem,
  TabsPageItem: Tabs.Page,
  TabsPages: Tabs.Pages,
  TypeDefReference,
  InlineSignup,
  InlinePopover,
  InstallFeedback,
  WhatsNextTile,
  Side,
  SideBySide,
  UserJourneyControls,
  EolPage,
  DeveloperIcons,
  OtelConfig,
};

// Runs `Mdx.compiledBody` (gatsby/mdx-fields.js), like MDX 1's MDXRenderer and
// @mdx-js/mdx's `runSync`, without shipping the MDX compiler. The body reads
// React (classic JSX runtime) and the components hook from its argument.
const MDXBody = ({ body }) => {
  const { default: Content } = useMemo(
    // eslint-disable-next-line no-new-func
    () => new Function(body)({ default: React, useMDXComponents }),
    [body]
  );

  return <Content />;
};

MDXBody.propTypes = {
  body: PropTypes.string.isRequired,
};

// Markup MDX 1 rendered inside a <p> (invalid, so React 17 patched it in the
// browser): it now renders valid, styled as it looked then
// (remark-plugins/lift-blocks.js, unwrap-jsx-lines.js).
const mdx1Markup = css`
  [data-mdx1-p] {
    margin-top: 0;
    margin-bottom: var(--paragraph-spacing);
    line-height: 1.969rem;

    &:last-child {
      margin-bottom: 0;
    }
  }

  [data-mdx1-inline-items] > li {
    margin: 0;

    &::marker {
      color: inherit;
    }
  }
`;

const MDXContainer = ({ body, children, components }) => {
  return (
    <MarkdownContainer css={mdx1Markup}>
      <MDX components={{ ...defaultComponents, ...components }}>
        {body && <MDXBody body={body} />}
      </MDX>
      {children}
    </MarkdownContainer>
  );
};

MDXContainer.propTypes = {
  body: PropTypes.string,
  components: PropTypes.object,
  children: PropTypes.node,
};

export default MDXContainer;
