import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    padding: spacing.sm,
    backgroundColor: colors.cardBackground,
    borderRadius: 8,
    elevation: 2,
    shadowColor: colors.black,
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: spacing.lg,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  iconContainer: {
    width: 50,
    height: 50,
    marginRight: spacing.sm,
  },
  icon: {
    width: 50,
    height: 50,
  },
  textContainer: {
    flex: 1,
  },
  headline: {
    ...typography.button,
    color: colors.black,
  },
  tagline: {
    ...typography.body,
    color: colors.gray,
  },
  advertiser: {
    fontSize: 12,
    color: colors.gray,
  },
  media: {
    width: '100%',
    height: 200,
    backgroundColor: colors.placeholder,
    marginBottom: spacing.sm,
  },
  callToAction: {
    height: 40,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 5,
  },
  overlay: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: colors.secondaryOverlay,
    padding: 6,
    borderRadius: 4,
  },
  overlayText: {
    color: colors.lime,
    ...typography.monospace,
    fontSize: 10,
    fontWeight: 'bold',
  },
  placeholderIcon: {
    backgroundColor: colors.border,
  },
  installButtonText: {
    ...typography.body,
    color: colors.white,
    fontWeight: 'bold',
  },
});
