import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: spacing.xl,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  innerContainer: {
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    overflow: 'hidden',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  iconContainer: {
    width: 60,
    height: 60,
    marginRight: spacing.md,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: colors.placeholder,
  },
  icon: {
    width: '100%',
    height: '100%',
  },
  textContainer: {
    flex: 1,
    justifyContent: 'space-between',
    height: 60,
  },
  headline: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 2,
  },
  tagline: {
    ...typography.caption,
    fontSize: 13,
    color: colors.textSecondary,
    flex: 1,
  },
  advertiser: {
    fontSize: 12,
    color: colors.gray,
    fontWeight: '500',
  },
  media: {
    width: '100%',
    height: 180,
    backgroundColor: colors.placeholder,
    marginBottom: spacing.md,
    borderRadius: 8,
    overflow: 'hidden',
  },
  callToAction: {
    height: 48,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 8,
    marginTop: spacing.xs,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: colors.overlayBackground,
    borderTopRightRadius: 12,
    borderBottomLeftRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 8,
    zIndex: 1,
  },
  overlayText: {
    color: colors.success,
    fontSize: 10,
    fontWeight: 'bold',
    textAlign: 'right',
  },
  placeholderIcon: {
    backgroundColor: colors.border,
  },
  installButtonText: {
    ...typography.body,
    color: colors.white,
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stars: {
    color: colors.star,
    marginRight: 5,
    fontSize: 12,
  },
  metaRow: {
    flexDirection: 'row',
    marginTop: 4,
  },
});
