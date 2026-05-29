# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ecommerce-flow.spec.ts >> E-Commerce Login and Purchase Flow >> Login, add iPhone X to cart, and checkout
- Location: tests\ecommerce-flow.spec.ts:4:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.check: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('checkbox', { name: /I Agree to the terms and conditions/i })
    - locator resolved to <input id="terms" name="terms" type="checkbox"/>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="modal-backdrop fade show"></div> intercepts pointer events
    - retrying click action
    - waiting 20ms
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - <div class="modal-backdrop fade show"></div> intercepts pointer events
  2 × retrying click action
      - waiting 100ms
      - waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div id="myModal" class="modal fade show">…</div> intercepts pointer events
  46 × retrying click action
       - waiting 500ms
       - waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <div id="myModal" class="modal fade show">…</div> intercepts pointer events
  - retrying click action
    - waiting 500ms

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - link "Free Access to InterviewQues/ResumeAssistance/Material" [ref=e3] [cursor=pointer]:
      - /url: https://rahulshettyacademy.com/documents-request
    - link "Get Shortlisted by Recruiters - Take QA Skill Assessments on TechSmartHire" [ref=e4] [cursor=pointer]:
      - /url: https://techsmarthire.com/
  - generic [ref=e5]:
    - heading [level=3] [ref=e6]:
      - img [ref=e8]
    - generic [ref=e14]:
      - generic [ref=e15]:
        - generic [ref=e16]: "Username:"
        - textbox "Username:" [ref=e17]: rahulshettyacademy
      - generic [ref=e18]:
        - generic [ref=e19]: "Password:"
        - textbox "Password:" [ref=e20]: Learning@830$3mK2
      - generic [ref=e22]:
        - generic [ref=e23] [cursor=pointer]:
          - text: Admin
          - radio "Admin" [ref=e24]
        - generic [ref=e26] [cursor=pointer]:
          - text: User
          - radio "User" [checked] [active] [ref=e27]
      - combobox [ref=e30]:
        - option "Student" [selected]
        - option "Teacher"
        - option "Consultant"
      - generic [ref=e31]:
        - generic [ref=e32]:
          - checkbox "I Agree to the terms and conditions" [ref=e34]
          - generic [ref=e35]:
            - text: I Agree to the
            - link "terms and conditions" [ref=e36] [cursor=pointer]:
              - /url: "#"
        - button "Sign In" [ref=e37] [cursor=pointer]
      - paragraph [ref=e39]:
        - text: (username is
        - generic [ref=e40]: rahulshettyacademy
        - text: and Password is
        - generic [ref=e41]: Learning@830$3mK2
        - text: )
  - generic [ref=e43]:
    - paragraph [ref=e45]: You will be limited to only fewer functionalities of the app. Proceed?
    - generic [ref=e46]:
      - button "Cancel" [ref=e47] [cursor=pointer]
      - button "Okay" [ref=e48] [cursor=pointer]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('E-Commerce Login and Purchase Flow', () => {
  4  |   test('Login, add iPhone X to cart, and checkout', async ({ page }) => {
  5  |     // Navigate to the login page
  6  |     await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  7  |     
  8  |     // Wait for page to load
  9  |     await page.waitForLoadState('domcontentloaded');
  10 |     
  11 |     // Sign in with credentials
  12 |     // Enter username
  13 |     await page.getByRole('textbox', { name: /Username/i }).fill('rahulshettyacademy');
  14 |     
  15 |     // Enter password - correct password is Learning@830$3mK2
  16 |     await page.getByRole('textbox', { name: /Password/i }).fill('Learning@830$3mK2');
  17 |     
  18 |     // Select User radio button
  19 |     await page.getByRole('radio', { name: /User/i }).check();
  20 |     
  21 |     // Handle the modal that appears when selecting User
  22 |     if (await page.locator('text=You will be limited').isVisible()) {
  23 |       await page.getByRole('button', { name: /Okay/i }).click();
  24 |     }
  25 |     
  26 |     // Check terms and conditions checkbox
> 27 |     await page.getByRole('checkbox', { name: /I Agree to the terms and conditions/i }).check();
     |                                                                                        ^ Error: locator.check: Test timeout of 30000ms exceeded.
  28 |     
  29 |     // Click Sign In button
  30 |     await page.getByRole('button', { name: /Sign In/i }).click();
  31 |     
  32 |     // Wait for navigation and products to load
  33 |     await page.waitForNavigation();
  34 |     await page.waitForLoadState('domcontentloaded');
  35 |     
  36 |     // Verify we're on the shop page
  37 |     await expect(page).toHaveURL(/shop/);
  38 |     
  39 |     // Find and click on iPhone X product Add button
  40 |     const iphoneAddButton = page.locator('button:has-text("Add")').first();
  41 |     await iphoneAddButton.click();
  42 |     
  43 |     // Wait briefly for product to be added to cart
  44 |     await page.waitForTimeout(500);
  45 |     
  46 |     // Wait for cart page to load
  47 |     await page.waitForLoadState('domcontentloaded');
  48 |     
  49 |     // Verify iPhone X is in the cart
  50 |     await expect(page.locator('text=iphone X')).toBeVisible();
  51 |     
  52 |     // Verify product price is displayed
  53 |     await expect(page.locator('text=₹. 100000')).toBeVisible();
  54 |     
  55 |     // Click the Checkout button to proceed to checkout form
  56 |     const checkoutBtn = page.locator('button:has-text("Checkout")');
  57 |     await checkoutBtn.click();
  58 |     
  59 |     // Wait for checkout form to appear
  60 |     await page.waitForTimeout(500);
  61 |     
  62 |     // Fill in delivery location
  63 |     const locationInput = page.locator('input[placeholder*="delivery location"]').or(page.locator('input')).first();
  64 |     await locationInput.fill('New York');
  65 |     
  66 |     // Check terms and conditions checkbox for checkout
  67 |     const termsCheckbox = page.locator('checkbox').or(page.locator('input[type="checkbox"]'));
  68 |     await termsCheckbox.check();
  69 |     
  70 |     // Click Purchase button
  71 |     const purchaseBtn = page.locator('button:has-text("Purchase")');
  72 |     await purchaseBtn.click();
  73 |     
  74 |     // Wait for success message
  75 |     await page.waitForTimeout(1000);
  76 |     
  77 |     // Verify successful purchase - check for success message
  78 |     const successMessage = page.locator('text=Success!');
  79 |     await expect(successMessage).toBeVisible({ timeout: 5000 });
  80 |     
  81 |     // Verify order confirmation text
  82 |     const confirmationText = page.locator('text=Thank you');
  83 |     await expect(confirmationText).toBeVisible();
  84 |   });
  85 | });
  86 | 
```