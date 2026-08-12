import { SxProps, Theme } from '@mui/material';

export type SXMap = Record<string, SxProps<Theme>>;

export const NAME_RE = /^[\p{L}\p{N}\p{S}._\u200C()-][\p{L}\p{N}\p{S} ._\u200C()-]{0,199}$/u;
export const NUMBER_RE = /^[0-9]+$/;
export const MOBILE_RE = /^0\d{10}$/;
export const NATIONAL_CODE_RE = /^[0-9]{10}$/;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const DECIMAL_NUMBER_RE = /^(?:\d+)(?:\.\d{0,4})?$/;
export const PERCENT_NUMBER_RE = /^(100(?:\.0{1,4})?|(?:\d{1,2})(?:\.\d{1,4})?)$/;

export const MAIN_COLOR = '#A67C00';
export const SECONDARY_COLOR = '#0c6e18';
