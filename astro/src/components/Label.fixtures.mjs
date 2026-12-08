// Fixtures for the section label, with labels from the Connect AUX-2
// and Home Assistant Link pages. Not a port of a Jekyll element, so
// there is no `liquid` source.
export default {
  title: "Label",
  width: "16rem",
  description: "Pill with a dot that introduces a section.",
  variants: [
    { name: "default", slot: "Ease" },
    { name: "secondary", props: { variant: "secondary" }, slot: "Privacy" },
    { name: "tertiary", props: { variant: "tertiary" }, slot: "Voice assistants" },
    { name: "connect", props: { variant: "connect" }, dark: true, slot: "The smart home multi-tool" },
  ],
};
