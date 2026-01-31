class TranslatorPage {
    constructor(page) {
        this.page = page;
        // Use attribute selectors which are more stable than IDs for this site
        this.singlishInput = page.locator('textarea[placeholder*="Singlish"]');
        this.sinhalaOutput = page.locator('div.whitespace-pre-wrap.bg-slate-50');
    }

    async navigate() {
        await this.page.goto('https://www.swifttranslator.com/', { 
            waitUntil: 'networkidle' 
        });
    }

    async enterText(text) {
        await this.singlishInput.waitFor({ state: 'visible' });
        await this.singlishInput.fill(""); // Clear first
        // fill() triggers the input event needed for real-time translation
        await this.singlishInput.fill(text); 
    }

    async getTranslatedText() {
        // Wait for the output div to contain text (ignores initial empty state)
        await this.page.waitForFunction(() => {
            const el = document.querySelector('div.whitespace-pre-wrap.bg-slate-50');
            return el && el.innerText.trim().length > 0;
        }, { timeout: 5000 }).catch(() => {});

        const result = await this.sinhalaOutput.innerText();
        return result.trim();
    }
}

module.exports = { TranslatorPage };