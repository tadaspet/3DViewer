import { MAX_STRING_LENGTH_INFO_ROW } from '../types/Constants';

export const formatValue = (val: string | number, maxLength: number = MAX_STRING_LENGTH_INFO_ROW): string => {
    const stringValue = String(val);
    if (typeof val === 'string' && stringValue.length > maxLength) {
      return `${stringValue.substring(0, maxLength)}...`;
    }
    return stringValue;
  };