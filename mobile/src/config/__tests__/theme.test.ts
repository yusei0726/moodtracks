import {theme} from '../theme';

describe('theme', () => {
  describe('colors', () => {
    it('defines background color as dark theme', () => {
      expect(theme.colors.background).toBe('#1A1A1D');
    });

    it('defines primary color as purple', () => {
      expect(theme.colors.primary).toBeDefined();
      expect(theme.colors.primary).toMatch(/^#[0-9A-F]{6}$/i);
    });

    it('defines secondary color', () => {
      expect(theme.colors.secondary).toBeDefined();
      expect(theme.colors.secondary).toMatch(/^#[0-9A-F]{6}$/i);
    });

    it('defines text colors for dark theme', () => {
      expect(theme.colors.text.primary).toBeDefined();
      expect(theme.colors.text.secondary).toBeDefined();
      expect(theme.colors.text.disabled).toBeDefined();
    });

    it('defines border color', () => {
      expect(theme.colors.border).toBeDefined();
    });

    it('defines error color', () => {
      expect(theme.colors.error).toBeDefined();
    });

    it('defines success color', () => {
      expect(theme.colors.success).toBeDefined();
    });
  });

  describe('spacing', () => {
    it('defines spacing scale with xs, sm, md, lg, xl', () => {
      expect(theme.spacing.xs).toBeDefined();
      expect(theme.spacing.sm).toBeDefined();
      expect(theme.spacing.md).toBeDefined();
      expect(theme.spacing.lg).toBeDefined();
      expect(theme.spacing.xl).toBeDefined();
    });

    it('uses consistent spacing increments', () => {
      expect(theme.spacing.xs).toBeLessThan(theme.spacing.sm);
      expect(theme.spacing.sm).toBeLessThan(theme.spacing.md);
      expect(theme.spacing.md).toBeLessThan(theme.spacing.lg);
      expect(theme.spacing.lg).toBeLessThan(theme.spacing.xl);
    });
  });

  describe('typography', () => {
    it('defines fontSize scale', () => {
      expect(theme.typography.fontSize.xs).toBeDefined();
      expect(theme.typography.fontSize.sm).toBeDefined();
      expect(theme.typography.fontSize.md).toBeDefined();
      expect(theme.typography.fontSize.lg).toBeDefined();
      expect(theme.typography.fontSize.xl).toBeDefined();
      expect(theme.typography.fontSize.xxl).toBeDefined();
    });

    it('defines fontWeight scale', () => {
      expect(theme.typography.fontWeight.normal).toBe('400');
      expect(theme.typography.fontWeight.medium).toBe('500');
      expect(theme.typography.fontWeight.semibold).toBe('600');
      expect(theme.typography.fontWeight.bold).toBe('700');
    });

    it('uses consistent fontSize increments', () => {
      expect(theme.typography.fontSize.xs).toBeLessThan(
        theme.typography.fontSize.sm
      );
      expect(theme.typography.fontSize.sm).toBeLessThan(
        theme.typography.fontSize.md
      );
      expect(theme.typography.fontSize.md).toBeLessThan(
        theme.typography.fontSize.lg
      );
    });
  });

  describe('shadows', () => {
    it('defines shadow styles for elevation', () => {
      expect(theme.shadows.sm).toBeDefined();
      expect(theme.shadows.md).toBeDefined();
      expect(theme.shadows.lg).toBeDefined();
    });

    it('includes shadowColor, shadowOffset, shadowOpacity, shadowRadius', () => {
      expect(theme.shadows.sm.shadowColor).toBeDefined();
      expect(theme.shadows.sm.shadowOffset).toBeDefined();
      expect(theme.shadows.sm.shadowOpacity).toBeDefined();
      expect(theme.shadows.sm.shadowRadius).toBeDefined();
      expect(theme.shadows.sm.elevation).toBeDefined(); // Android
    });
  });

  describe('borderRadius', () => {
    it('defines borderRadius scale', () => {
      expect(theme.borderRadius.sm).toBeDefined();
      expect(theme.borderRadius.md).toBeDefined();
      expect(theme.borderRadius.lg).toBeDefined();
      expect(theme.borderRadius.full).toBeDefined();
    });

    it('uses consistent borderRadius increments', () => {
      expect(theme.borderRadius.sm).toBeLessThan(theme.borderRadius.md);
      expect(theme.borderRadius.md).toBeLessThan(theme.borderRadius.lg);
    });
  });
});
