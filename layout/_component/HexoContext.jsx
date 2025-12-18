import {createContext, use} from 'react';
export const HexoContext = createContext({});
export const useHexoContext = () => use(HexoContext);
