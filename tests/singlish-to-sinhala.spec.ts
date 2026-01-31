import { test, expect } from '@playwright/test';

/**
 * Data extracted from your "my one.xlsx" file.
 * Total scenarios: 35 (24 Positive, 10 Negative, 1 UI)
 */
const testData = [
  { id: 'Pos_Fun_0001', name: 'Simple interrogative', input: 'oyaata kohomadha?', expected: 'ඔයාට කොහොමද?' },
  { id: 'Pos_Fun_0002', name: 'Imperative command', input: 'vahaama enna', expected: 'වහාම එන්න' },
  { id: 'Pos_Fun_0003', name: 'Positive sentence', input: 'api heta enavaa', expected: 'අපි හෙට එනවා' },
  { id: 'Pos_Fun_0004', name: 'Negative sentence', input: 'mama ehema karanne naehae', expected: 'මම එහෙම කරන්නේ නැහැ' },
  { id: 'Pos_Fun_0005', name: 'Compound sentence', input: 'api kaeema kanna yanavaa saha passee kathaa karamu', expected: 'අපි කෑම කන්න යනවා සහ පස්සේ කතා කරමු' },
  { id: 'Pos_Fun_0006', name: 'Polite request', input: 'karuNaakaralaa mata podi udhavvak karanna puLuvandha?', expected: 'කරුණාකරලා මට පොඩි උදව්වක් කරන්න පුළුවන්ද?' },
  { id: 'Pos_Fun_0007', name: 'Informal phrasing', input: 'ehema karapan', expected: 'එහෙම කරපන්' },
  { id: 'Pos_Fun_0008', name: 'Repeated words', input: 'hari hari lassanayi', expected: 'හරි හරි ලස්සනයි' },
  { id: 'Pos_Fun_0009', name: 'Past tense', input: 'mama iiyee gedhara giyaa', expected: 'මම ඊයේ ගෙදර ගියා' },
  { id: 'Pos_Fun_0010', name: 'Present tense', input: 'mama dhaen vaeda karanavaa', expected: 'මම දැන් වැඩ කරනවා' },
  { id: 'Pos_Fun_0011', name: 'Future plan', input: 'api iiLaGa sathiyee yamu', expected: 'අපි ඊළඟ සතියේ යමු' },
  { id: 'Pos_Fun_0012', name: 'Mixed English term', input: 'Zoom meeting ekak thiyennee', expected: 'Zoom meeting එකක් තියෙන්නේ' },
  { id: 'Pos_Fun_00013', name: 'Place name', input: 'api Kandy yamu', expected: 'අපි Kandy යමු' },
  { id: 'Pos_Fun_0014', name: 'Pronoun singular', input: 'oyaa enavadha?', expected: 'ඔයා එනවද?' },
  { id: 'Pos_Fun_0015', name: 'Pronoun plural', input: 'oyaalaa enavaa', expected: 'ඔයාලා එනවා' },
  { id: 'Pos_Fun_0016', name: 'Currency format', input: 'Rs. 5343 gevanna oonee', expected: 'Rs. 5343 ගෙවන්න ඕනේ' },
  { id: 'Pos_Fun_0017', name: 'Time format', input: '7.30 AM enna', expected: '7.30 AM එන්න' },
  { id: 'Pos_Fun_0018', name: 'Date format', input: '25/12/2025 holiday', expected: '25/12/2025 holiday' },
  { id: 'Pos_Fun_0019', name: 'Unit measurement', input: 'kg dhekak ganna', expected: 'kg දෙකක් ගන්න' },
  { id: 'Pos_Fun_0020', name: 'Multiple spaces', input: 'mama   gedhara   yanavaa', expected: 'මම   ගෙදර   යනවා' },
  { id: 'Pos_Fun_0021', name: 'Line break input', input: `mama gedhara yanavaa
api passee kathaa karamu`, expected: `මම ගෙදර යනවා
අපි පස්සේ කතා කරමු` },
  { id: 'Pos_Fun_0022', name: 'Long paragraph', input: 'dhitvaa suLi kuNaatuva samaGa aethi vuu gQQvathura saha naayayaeem heethuven maarga sQQvarDhana aDhikaariya sathu maarga kotas 430k vinaashayata pathva aethi athara, ehi samastha dhiga pramaaNaya kiloomiitar 300k pamaNa vana bava pravaahana,mahaamaarga saha naagarika sQQvarDhana amaathYA bimal rathnaayaka saDHahan kaLeeya.', expected: 'දිට්වා සුළි කුණාටුව සමඟ ඇති වූ ගංවතුර සහ නායයෑම් හේතුවෙන් මාර්ග සංවර්ධන අධිකාරිය සතු මාර්ග කොටස් 430ක් විනාශයට පත්ව ඇති අතර, එහි සමස්ත දිග ප්‍රමාණය කිලෝමීටර් 300ක් පමණ වන බව ප්‍රවාහන,මහාමාර්ග සහ නාගරික සංවර්ධන අමාත්‍ය බිමල් රත්නායක සඳහන් කළේය.' },

  // Negative functional test cases
  { id: 'Neg_Fun_0001', name: 'Joined words without spaces', input: 'mamagehdarayanavaa', expected: 'Incorrect or partially unreadable Sinhala output' },
  { id: 'Neg_Fun_0002', name: 'Heavy spelling mistakes', input: 'mama gdr yanva', expected: 'Incorrect Sinhala output due to spelling errors' },
  { id: 'Neg_Fun_0003', name: 'Slang and mixed English overload', input: 'machan today meeting eka cancel wela btw later msg karannam', expected: 'Partially converted Sinhala with broken structure' },
  { id: 'Neg_Fun_0004', name: 'Incorrect word order', input: 'enna mama gedhara', expected: 'Unnatural or incorrect Sinhala sentence' },
  { id: 'Neg_Fun_0005', name: 'Special character interruption', input: 'mama ge#dhara yanavaa', expected: 'Corrupted Sinhala output' },
  { id: 'Neg_Fun_0006', name: 'Excessive letter repetition', input: 'mama gedhara yannaaaa', expected: 'Incorrect word stretching in Sinhala' },
  { id: 'Neg_Fun_0007', name: 'Conflicting tense indicators', input: 'mama heta giyaa', expected: 'Grammatically incorrect Sinhala tense' },
  { id: 'Neg_Fun_0008', name: 'Multiple punctuation marks', input: 'oyaata kohomadha???', expected: 'Incorrect punctuation handling' },
  { id: 'Neg_Fun_0009', name: 'Excessive line breaks', input: `mama gedhara


yanavaa`, expected: 'Broken Sinhala formatting' },
  { id: 'Neg_Fun_0010', name: 'Long noisy mixed input', input: 'mama gedhara yanavaa machan btw api later call karamu ok zoom link eka asap evapan thx', expected: 'Partially incorrect Sinhala output' },

  // UI test case
  { id: 'Pos_UI_0001', name: 'Verify real-time Sinhala output update while typing', input: 'mama gedhara yanavaa', expected: 'Sinhala output should update automatically in real-time as the user types and display: මම ගෙදර යනවා' }
];

test.describe('IT3040 Assignment: Swift Translator Automation', () => {

  test.beforeEach(async ({ page }) => {
    // Navigate to the translator and wait for it to load
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  });

  for (const scenario of testData) {
    test(`${scenario.id}: ${scenario.name} | SAVINDU`, async ({ page }, testInfo) => {
      // 1. Identify Input and Output fields
      // Based on the site structure, we find the first and last textareas
      const inputArea = page.getByPlaceholder("Input Your Singlish Text Here.");
      const outputArea = page.locator('div.bg-slate-50');

      // 2. Perform actions
      await inputArea.fill(scenario.input);
      
      // 3. Wait for real-time conversion (Brief delay for JS to run)
      await page.waitForTimeout(1000); 

      // 4. Capture Actual Output
      const actualOutput = await outputArea.innerHTML();

      // 5. Log for Excel Reporting
      console.log(`TC ID: ${scenario.id}`);
      console.log(`Actual Output: ${actualOutput}`);

      // 6. Attach to report for easy copying
      testInfo.annotations.push({
        type: 'Actual Output (Sinhala)',
        description: actualOutput
      });

      await expect(outputArea).toHaveText(scenario.expected);

      // // 7. Verify Result (Assertions)
      // // Note: Negative scenarios might fail this assertion, which validates the "Failure"
      // if (scenario.id.startsWith('Pos')) {
        
      // } else {
      //   // For Negative scenarios, we expect some inconsistency or capture the bug
      //   console.warn(`[NEG] ${scenario.id} captured result: ${actualOutput}`);
      // }
    });
  }

  
});