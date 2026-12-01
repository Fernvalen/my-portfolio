// tests/visual-regression.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Visual Regression Snapshot Tests', () => {

  // Home Page - Default Layout
  test('Home page default visual layout', async ({ page }) => {
    await page.goto('./');
    // Ensure all web fonts and initial transitions settle
    await page.waitForLoadState('networkidle');
    
    await expect(page).toHaveScreenshot('home-default-layout.png', {
      fullPage: true,
      maxDiffPixelRatio: 0.02, // Allows minor anti-aliasing variations
    });
  });

  // About Page - Default Layout
  test('About page default visual layout', async ({ page }) => {
    await page.goto('./about');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveScreenshot('about-default-layout.png', {
      fullPage: true,
      maxDiffPixelRatio: 0.02,
    });
  });

  // Projects Page - Default Layout
  test('Projects page default visual layout', async ({ page }) => {
    await page.goto('./projects');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveScreenshot('projects-default-layout.png', {
      fullPage: true,
      maxDiffPixelRatio: 0.02,
    });
  });

  // 4. Home Page - Mobile Breakpoint Layout
  test('Home page mobile single-column collapse layout', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 }); // iPhone 14/15 size
    await page.goto('./');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveScreenshot('home-mobile-layout.png', {
      fullPage: true,
      maxDiffPixelRatio: 0.03,
    });
  });

});