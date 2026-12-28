import React from 'react';
import Navigation from './Navigation';
import { useStaticQuery, graphql } from 'gatsby';

const KbNav = ({ className }) => {
  const { nav } = useStaticQuery(kbQuery);
  return <Navigation nav={nav} className={className} />;
};

const kbQuery = graphql`
  query {
    nav(slug: "/docs/kb") {
      id
      title(locale: "en")
      url
      filterable
      pages {
        ...StyleGuideLayout_navPages
        pages {
          ...StyleGuideLayout_navPages
          pages {
            ...StyleGuideLayout_navPages
            pages {
              ...StyleGuideLayout_navPages
              pages {
                ...StyleGuideLayout_navPages
                pages {
                  ...StyleGuideLayout_navPages
                }
              }
            }
          }
        }
      }
    }
  }
`;

export default KbNav;
