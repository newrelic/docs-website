import React from 'react';

import MDXContainer from './MDXContainer';

const InstallNextSteps = ({ mdx, className }) => {
  return (
    <div className={className}>
      {mdx?.compiledBody && <MDXContainer body={mdx.compiledBody} />}
    </div>
  );
};

export default InstallNextSteps;
