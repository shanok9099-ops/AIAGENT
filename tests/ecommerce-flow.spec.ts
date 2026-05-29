import { test, expect } from '@playwright/test';

test.describe('E-Commerce Login and Purchase Flow', () => {
  test('Login, add iPhone X to cart, and checkout', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    
    // Wait for page to load
    await page.waitForLoadState('domcontentloaded');
    
    // Sign in with credentials
    // Enter username
    await page.getByRole('textbox', { name: /Username/i }).fill('rahulshettyacademy');
    
    // Enter password - correct password is Learning@830$3mK2
    await page.getByRole('textbox', { name: /Password/i }).fill('Learning@830$3mK2');
    
    // Select User radio button
    await page.getByRole('radio', { name: /User/i }).check();
    
    // Wait for modal to appear
    await page.waitForSelector('#myModal', { state: 'visible' });
    
    // Handle the modal that appears when selecting User
    const okayButton = page.getByRole('button', { name: /Okay/i });
    await okayButton.click();
    
    // Wait for modal to close
    await page.waitForSelector('#myModal', { state: 'hidden' });
    await page.waitForTimeout(300);
    
    // Check terms and conditions checkbox
    await page.getByRole('checkbox', { name: /I Agree to the terms and conditions/i }).check();
    
    // Click Sign In button
    await page.getByRole('button', { name: /Sign In/i }).click();
    
    // Wait for navigation and products to load
    await page.waitForNavigation();
    await page.waitForLoadState('domcontentloaded');
    
    // Verify we're on the shop page
    await expect(page).toHaveURL(/shop/);
    
    // Find and click on iPhone X product Add button
    const iphoneAddButton = page.locator('button:has-text("Add")').first();
    await iphoneAddButton.click();
    
    // Wait briefly for product to be added to cart
    await page.waitForTimeout(500);
    
    // Wait for cart page to load
    await page.waitForLoadState('domcontentloaded');
    
    // Verify iPhone X is in the cart
    await expect(page.locator('text=iphone X')).toBeVisible();
    
    // Verify product price is displayed
    await expect(page.locator('text=₹. 100000')).toBeVisible();
    
    // Click the Checkout button to proceed to checkout form
    const checkoutBtn = page.locator('button:has-text("Checkout")');
    await checkoutBtn.click();
    
    // Wait for checkout form to appear
    await page.waitForTimeout(500);
    
    // Fill in delivery location
    const locationInput = page.locator('input[placeholder*="delivery location"]').or(page.locator('input')).first();
    await locationInput.fill('New York');
    
    // Check terms and conditions checkbox for checkout
    const termsCheckbox = page.locator('checkbox').or(page.locator('input[type="checkbox"]'));
    await termsCheckbox.check();
    
    // Click Purchase button
    const purchaseBtn = page.locator('button:has-text("Purchase")');
    await purchaseBtn.click();
    
    // Wait for success message
    await page.waitForTimeout(1000);
    
    // Verify successful purchase - check for success message
    const successMessage = page.locator('text=Success!');
    await expect(successMessage).toBeVisible({ timeout: 5000 });
    
    // Verify order confirmation text
    const confirmationText = page.locator('text=Thank you');
    await expect(confirmationText).toBeVisible();
  });
});
