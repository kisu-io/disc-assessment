import { test, expect } from '@playwright/test';

test.describe('DISC Assessment Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Clear local storage before each test
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
  });

  test('should complete full assessment flow', async ({ page }) => {
    // Start from homepage
    await page.goto('/');
    
    // Check onboarding content
    await expect(page.locator('h1')).toContainText('Discover Your DISC Personality Type');
    
    // Start assessment
    await page.getByRole('button', { name: /start assessment/i }).click();
    
    // Should be on assessment page
    await expect(page.locator('h2')).toContainText('I am comfortable making quick decisions');
    
    // Answer first question
    await page.getByRole('radio', { name: /strongly agree/i }).click();
    
    // Navigate to next question
    await page.getByRole('button', { name: /next/i }).click();
    
    // Should be on second question
    await expect(page.locator('text=Question 2 of 28')).toBeVisible();
    
    // Test keyboard navigation
    await page.keyboard.press('3'); // Select rating 3
    await page.keyboard.press('ArrowRight'); // Go to next question
    
    // Continue through assessment (answer remaining questions with score 3)
    for (let i = 2; i < 28; i++) {
      // Wait for question to load
      await expect(page.locator(`text=Question ${i + 1} of 28`)).toBeVisible();
      
      // Answer with score 3 (neutral)
      await page.keyboard.press('3');
      
      if (i < 27) {
        // Navigate to next question
        await page.keyboard.press('ArrowRight');
      }
    }
    
    // Complete assessment on last question
    await page.getByRole('button', { name: /complete assessment/i }).click();
    
    // Should redirect to results page
    await expect(page.locator('h1')).toContainText('Your DISC Assessment Results');
    
    // Check that results are displayed
    await expect(page.locator('text=Primary')).toBeVisible();
    await expect(page.locator('text=Dominance')).toBeVisible();
    
    // Check radar chart is present
    await expect(page.locator('.recharts-wrapper')).toBeVisible();
    
    // Test copy summary functionality
    await page.getByRole('button', { name: /copy summary/i }).click();
    await expect(page.getByText('Copied!')).toBeVisible();
    
    // Test share functionality
    await page.getByRole('button', { name: /share results/i }).click();
    await expect(page.getByText('Link Copied!')).toBeVisible();
  });

  test('should persist progress and allow resuming', async ({ page }) => {
    await page.goto('/');
    
    // Start assessment
    await page.getByRole('button', { name: /start assessment/i }).click();
    
    // Answer first few questions
    await page.getByRole('radio', { name: /strongly agree/i }).click();
    await page.getByRole('button', { name: /next/i }).click();
    
    await page.keyboard.press('4');
    await page.keyboard.press('ArrowRight');
    
    await page.keyboard.press('2');
    
    // Refresh the page to test persistence
    await page.reload();
    
    // Should resume from where we left off (question 3)
    await expect(page.locator('text=Question 3 of 28')).toBeVisible();
    
    // Previous answers should be preserved - navigate back to check
    await page.getByRole('button', { name: /previous/i }).click();
    await expect(page.locator('text=Question 2 of 28')).toBeVisible();
    
    // Score 4 should be selected
    await expect(page.getByRole('radio', { name: /agree - 4 out of 5/i })).toBeChecked();
  });

  test('should handle navigation between questions', async ({ page }) => {
    await page.goto('/assessment');
    
    // Answer first question
    await page.keyboard.press('5');
    await page.keyboard.press('ArrowRight');
    
    // Answer second question
    await page.keyboard.press('3');
    
    // Go back to first question
    await page.keyboard.press('ArrowLeft');
    await expect(page.locator('text=Question 1 of 28')).toBeVisible();
    
    // Verify first question answer is preserved
    await expect(page.getByRole('radio', { name: /strongly agree - 5 out of 5/i })).toBeChecked();
    
    // Previous button should be disabled on first question
    await expect(page.getByRole('button', { name: /previous/i })).toBeDisabled();
    
    // Go forward again
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('text=Question 2 of 28')).toBeVisible();
    
    // Second question answer should be preserved
    await expect(page.getByRole('radio', { name: /neutral - 3 out of 5/i })).toBeChecked();
  });

  test('should show progress correctly', async ({ page }) => {
    await page.goto('/assessment');
    
    // Check initial progress
    await expect(page.locator('text=Question 1 of 28')).toBeVisible();
    
    // Progress bar should be at ~3.6% (1/28)
    const progressBar = page.locator('[role="progressbar"]');
    await expect(progressBar).toHaveAttribute('aria-valuenow', '4'); // Rounded percentage
    
    // Answer question and move to next
    await page.keyboard.press('3');
    await page.keyboard.press('ArrowRight');
    
    // Progress should increase
    await expect(page.locator('text=Question 2 of 28')).toBeVisible();
    await expect(progressBar).toHaveAttribute('aria-valuenow', '7'); // ~7.1%
  });

  test('should validate accessibility features', async ({ page }) => {
    await page.goto('/assessment');
    
    // Check skip link functionality
    await page.keyboard.press('Tab');
    const skipLink = page.getByText('Skip to main content');
    await expect(skipLink).toBeFocused();
    
    // Check ARIA labels and roles
    const questionText = page.locator('#question-text');
    await expect(questionText).toBeVisible();
    
    const radioGroup = page.locator('[role="radiogroup"]');
    await expect(radioGroup).toHaveAttribute('aria-labelledby', 'question-text');
    
    // Check progress bar accessibility
    const progressBar = page.locator('[role="progressbar"]');
    await expect(progressBar).toHaveAttribute('aria-label');
    await expect(progressBar).toHaveAttribute('aria-valuenow');
    await expect(progressBar).toHaveAttribute('aria-valuemin', '0');
    await expect(progressBar).toHaveAttribute('aria-valuemax', '100');
  });

  test('should work on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/assessment');
    
    // Check that UI elements are visible and functional on mobile
    await expect(page.locator('h2')).toBeVisible();
    
    // Scale buttons should be tappable
    const firstScaleButton = page.getByRole('radio').first();
    await expect(firstScaleButton).toBeVisible();
    
    // Tap to select
    await firstScaleButton.tap();
    await expect(firstScaleButton).toBeChecked();
    
    // Navigation buttons should be visible
    await expect(page.getByRole('button', { name: /next/i })).toBeVisible();
  });
});