import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: spacing.lg,
  },
  header: {
    ...typography.header,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subHeader: {
    ...typography.subHeader,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },
  metricsCard: {
    backgroundColor: colors.cardBackground,
    padding: spacing.md,
    borderRadius: 10,
    marginBottom: spacing.lg,
    borderLeftWidth: 5,
    borderLeftColor: colors.primary,
    elevation: 2,
    shadowColor: colors.black,
    shadowOpacity: 0.1,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
  },
  metricsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: spacing.sm,
    color: colors.text,
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  metricValue: {
    fontWeight: 'bold',
    color: colors.primary,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    marginBottom: spacing.xl,
  },
  button: {
    backgroundColor: colors.white,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.md,
    width: '47%',
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    ...typography.button,
    color: colors.primary,
  },
  section: {
    marginTop: spacing.lg,
    alignItems: 'center',
  },
  sectionTitle: {
    ...typography.sectionTitle,
    marginBottom: spacing.sm,
    color: colors.text,
  },
});
