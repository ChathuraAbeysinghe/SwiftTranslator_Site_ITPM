const { test, expect } = require('@playwright/test');
const { TranslatorPage } = require('../pages/TranslatorPage');

test.describe('SwiftTranslator Automation - IT23829206', () => {
    let translator;

    const positiveTests = [
        { id: 'Pos_Fun_0001', input: 'oyata kohomadha?', expected: 'ඔයට කොහොමද?' },
        { id: 'Pos_Fun_0002', input: 'mama gedhara yanna yanavaa', expected: 'මම ගෙදර යන්න යනවා' },
        { id: 'Pos_Fun_0003', input: 'mama vadata yanavaa e unata traffic eka nisaa yanna parakku venavaa', expected: 'traffic' },
        { id: 'Pos_Fun_0004', input: 'oya enavanam mamath ennam', expected: 'එනවනම් මමත් එන්නම්' },
        { id: 'Pos_Fun_0005', input: 'dhora vahanna', expected: 'දොර වහන්න' },
        { id: 'Pos_Fun_0006', input: 'api adha vaedakaramu', expected: 'අපි අද වැඩකරමු' },
        { id: 'Pos_Fun_0007', input: 'mata eeka karanna baee', expected: 'මට ඒක කරන්න බෑ' },
        { id: 'Pos_Fun_0008', input: 'karuNaakarala nishshabdhavenna puLuvandha?', expected: 'කරුණාකරල නිශ්ශබ්දවෙන්න පුළුවන්ද?' },
        { id: 'Pos_Fun_0009', input: 'eeka supiri vaedak', expected: 'ඒක සුපිරි වැඩක්' },
        { id: 'Pos_Fun_0010', input: 'suBha udhaeesanak', expected: 'සුභ උදෑසනක්' },
        { id: 'Pos_Fun_0011', input: '"hodhayi!" kiyalaa oyaa adhahas karanne mokakdha ?', expected: '"හොදයි!"' },
        { id: 'Pos_Fun_0012', input: 'mama udhee 6.00ta nagitalaa vadata yanava', expected: '6.00ට' },
        { id: 'Pos_Fun_0013', input: 'karuNaakaralaa mata udhavvak karanna puLuvandha?', expected: 'උදව්වක්' },
        { id: 'Pos_Fun_0014', input: 'mama chathura. mama SLIIT hi shishYayek.', expected: 'SLIIT' },
        { id: 'Pos_Fun_0015', input: 'api iiyee chithrapatayak balanna giyaa', expected: 'බලන්න ගියා' },
        { id: 'Pos_Fun_0016', input: 'mata ehema karanna bae', expected: 'බැ' },
        { id: 'Pos_Fun_0017', input: 'mama heta enavaa', expected: 'මම හෙට එනවා' },
        { id: 'Pos_Fun_0018', input: 'eyaa gedhara giyaa', expected: 'එයා ගෙදර ගියා' },
        { id: 'Pos_Fun_0019', input: 'api passee kathaa karamu.', expected: 'පස්සේ කතා කරමු' },
        { id: 'Pos_Fun_0020', input: 'oyaa 1/31/2026 gedhara yanna', expected: '1/31/2026' },
        { id: 'Pos_Fun_0021', input: 'Hello, kohomadha?', expected: 'Hello, කොහොමද?' },
        { id: 'Pos_Fun_0022', input: 'harima lassanayi', expected: 'හරිම ලස්සනයි' },
        { id: 'Pos_Fun_0023', input: 'api nuvara valata trip ekak yamu', expected: 'නුවර වලට' },
        { id: 'Pos_Fun_0024', input: 'Rs. 500 gaththaa', expected: 'Rs. 500 ගත්තා' }
    ];

    const negativeTests = [
        { id: 'Neg_Fun_0001', input: 'mama ggedara yanava', expected: 'මම ගෙදර යනවා' },
        { id: 'Neg_Fun_0002', input: 'api kolamba yamu', expected: 'අපි කොලඹ යමු' },
        { id: 'Neg_Fun_0003', input: 'apipassekathakaramu', expected: 'අපි පස්සේ කතා කරමු' },
        { id: 'Neg_Fun_0004', input: 'eyi bro eeka set karala denna', expected: 'එයි bro ඒක set කරල දෙන්න' },
        { id: 'Neg_Fun_0005', input: 'matamahansiiapitikakviveekagamu', expected: 'මටමහන්සී අපි ටිකක් විවේකගමු' },
        { id: 'Neg_Fun_0006', input: 'oyaa      mokadha    me thana karanne?', expected: 'ඔයා මොකද මෙතන කරන්නේ?' },
        { id: 'Neg_Fun_0007', input: 'oyaa \noya kohedha ya \nnna yannee ?', expected: 'ඔයා ඔය කොහෙද යන්න යන්නේ  ?' },
        { id: 'Neg_Fun_0008', input: 'mataoyage whatsapp numberekadenavada', expected: 'මට ඔයගෙ whatsapp number එක දෙනවද' },
        { id: 'Neg_Fun_0009', input: 'api gewalwalata yanna yanwaa', expected: 'අපි ගෙවල්වලට යන්න යන්වා' },
        { id: 'Neg_Fun_0010', input: 'mata 500kone', expected: 'මට 500කොනෙ' }
    ];

    test.beforeEach(async ({ page }) => {
        translator = new TranslatorPage(page);
        await translator.navigate();
    });

    for (const data of positiveTests) {
        test(`${data.id}: ${data.input}`, async () => {
            await translator.enterText(data.input);
            const output = await translator.getTranslatedText();
            expect(output).toContain(data.expected);
        });
    }

    for (const data of negativeTests) {
        test(`${data.id}: Issue with ${data.input}`, async () => {
            await translator.enterText(data.input);
            const output = await translator.getTranslatedText();
            expect(output).toContain(data.expected);
        });
    }

    test('Pos_UI_0001: Real-time translation update', async () => {
        await translator.enterText('mama yanavaa');
        const output = await translator.getTranslatedText();
        expect(output).toBe('මම යනවා');
    });
});