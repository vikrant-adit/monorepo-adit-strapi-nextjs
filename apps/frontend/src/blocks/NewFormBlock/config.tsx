import { ComponentConfig } from "@wecre8websites/strapi-page-builder-react";
import FormBlock  from "./component.client";
import { FormBlockProps } from "./component.client";
const FormBlockConfig: ComponentConfig<FormBlockProps> = {
  label: "Form",
  fields: {
    formKey: {
      type: "text",
      label: "Form Key",
    },
    forms: {
      type: "object",
      label: "Forms",
      objectFields: {},
    },
  },
  render: (props) => <FormBlock {...props} />,
};

export default FormBlockConfig;


