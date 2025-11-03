// Test script for AI-powered location detection

import { detectLocationTypeWithAI } from './aiLocationService';

/**
 * Test the AI location detection with various scenarios
 */
export const testAILocationDetection = async (): Promise<void> => {
  console.log('🧪 Testing AI Location Detection...\n');

  const testCases = [
    {
      name: 'New York City',
      data: {
        city: 'New York',
        state: 'New York',
        country: 'United States',
        result_type: 'building',
        category: 'building',
        formatted: '3939 Emmons Avenue, New York, NY 11235, United States'
      }
    },
    {
      name: 'Fort Lauderdale Beach',
      data: {
        city: 'Fort Lauderdale',
        state: 'Florida',
        country: 'United States',
        result_type: 'city',
        category: 'beach',
        formatted: 'Fort Lauderdale Beach, FL, United States'
      }
    },
    {
      name: 'Suburban Neighborhood',
      data: {
        city: 'Champaign',
        state: 'Illinois',
        country: 'United States',
        result_type: 'suburb',
        category: 'residential',
        formatted: 'Champaign, IL, United States'
      }
    },
    {
      name: 'Santa Monica Beach',
      data: {
        city: 'Santa Monica',
        state: 'California',
        country: 'United States',
        result_type: 'amenity',
        category: 'beach',
        formatted: 'Santa Monica Beach, CA, United States'
      }
    },
    {
      name: 'Chicago Downtown',
      data: {
        city: 'Chicago',
        state: 'Illinois',
        country: 'United States',
        result_type: 'district',
        category: 'commercial',
        formatted: 'Downtown Chicago, IL, United States'
      }
    }
  ];

  for (const testCase of testCases) {
    console.log(`📍 Testing: ${testCase.name}`);
    console.log(`   Data: ${JSON.stringify(testCase.data, null, 2)}`);
    
    try {
      const result = await detectLocationTypeWithAI(testCase.data);
      console.log(`   🤖 AI Result: ${result}`);
      console.log('   ✅ Success\n');
    } catch (error) {
      console.log(`   ❌ Error: ${error}`);
      console.log('   ⚠️ Failed\n');
    }
  }

  console.log('🧪 AI Location Detection Test Complete');
};

// Export the test function for manual testing
export default testAILocationDetection;
