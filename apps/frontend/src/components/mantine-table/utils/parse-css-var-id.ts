const parseCSSVarId = (id: string) => id.replaceAll(/[^a-zA-Z0-9]/g, '_');
export default parseCSSVarId;
