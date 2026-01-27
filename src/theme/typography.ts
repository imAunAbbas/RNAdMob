import { colors } from './colors';

export const typography = {
  header: {
    fontSize: 28,
    fontWeight: 'bold' as const,
  },
  subHeader: {
    fontSize: 16,
    fontWeight: '400' as const,
  },
  button: {
    fontSize: 16,
    fontWeight: '600' as const,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600' as const,
  },
  body: {
    fontSize: 14,
    color: colors.text,
  },
  caption: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  monospace: {
    fontFamily: 'Courier',
    fontSize: 12,
  },
};
