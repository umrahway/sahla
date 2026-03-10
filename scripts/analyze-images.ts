import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

async function analyzeImage() {
  const zai = await ZAI.create();
  
  const images = [
    '/home/z/my-project/upload/Screenshot_20260226_111440_com_android_chrome_ChromeTabbedActivity.jpg',
    '/home/z/my-project/upload/Screenshot_20260226_125125_com_android_chrome_ChromeTabbedActivity.jpg'
  ];
  
  for (const imagePath of images) {
    const imageBuffer = fs.readFileSync(imagePath);
    const base64Image = imageBuffer.toString('base64');
    
    const response = await zai.chat.completions.createVision({
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: 'Describe this screenshot in detail. What is shown on the screen? Are there any error messages or issues visible? List all UI elements, buttons, text content, and any problems you see.' },
            { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${base64Image}` } }
          ]
        }
      ],
      thinking: { type: 'disabled' }
    });
    
    console.log(`\n=== Analysis of ${imagePath.split('/').pop()} ===`);
    console.log(response.choices[0]?.message?.content);
  }
}

analyzeImage().catch(console.error);
