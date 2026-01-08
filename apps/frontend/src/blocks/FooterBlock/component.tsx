// File: component.tsx
import FooterClient, { FooterProps } from "./component.client";

// This wrapper normalizes builder block shape — some renderers pass (block) or (props)
const FooterBlock = (incoming: any) => {
  // renderer sometimes passes block object: { type, props }
  const props: FooterProps = incoming?.props ?? incoming?.block?.props ?? incoming ?? {};
  return <FooterClient {...props} />;
};

export default FooterBlock;

