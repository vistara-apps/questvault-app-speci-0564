import { useState } from 'react';
import OpenAI from 'openai';

export const useAI = () => {
  const [isGenerating, setIsGenerating] = useState(false);

  const generateCode = async (prompt) => {
    setIsGenerating(true);
    
    try {
      const openai = new OpenAI({
        apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
        baseURL: "https://openrouter.ai/api/v1",
        dangerouslyAllowBrowser: true,
      });

      const systemPrompt = `You are an expert Solidity developer and Base MiniKit specialist. Generate a complete, deployable smart contract and frontend code based on the user's description.

Include:
1. A secure Solidity smart contract
2. Basic frontend integration code
3. Base MiniKit configuration
4. Clear deployment instructions

Keep contracts simple but functional. Use OpenZeppelin imports when appropriate.`;

      const completion = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Create a crypto app: ${prompt}` }
        ],
        max_tokens: 2000
      });

      const response = completion.choices[0].message.content;
      
      // Parse response to extract contract and metadata
      return {
        name: extractAppName(prompt),
        contract: extractContract(response),
        frontend: extractFrontend(response),
        description: prompt,
        timestamp: Date.now()
      };
    } catch (error) {
      console.error('AI generation failed:', error);
      
      // Fallback to mock generation
      return generateMockCode(prompt);
    } finally {
      setIsGenerating(false);
    }
  };

  const extractAppName = (prompt) => {
    // Extract app name from prompt
    const words = prompt.split(' ').slice(0, 3);
    return words.map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  };

  const extractContract = (response) => {
    // Extract Solidity contract from AI response
    const contractMatch = response.match(/```solidity\n([\s\S]*?)\n```/);
    return contractMatch ? contractMatch[1] : generateMockContract();
  };

  const extractFrontend = (response) => {
    // Extract frontend code from AI response
    const frontendMatch = response.match(/```javascript\n([\s\S]*?)\n```/);
    return frontendMatch ? frontendMatch[1] : generateMockFrontend();
  };

  const generateMockCode = (prompt) => {
    return {
      name: extractAppName(prompt),
      contract: generateMockContract(),
      frontend: generateMockFrontend(),
      description: prompt,
      timestamp: Date.now()
    };
  };

  const generateMockContract = () => {
    return `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract MyApp is ERC721, Ownable {
    uint256 private _tokenCounter;
    
    constructor() ERC721("MyApp", "MYAPP") {
        _tokenCounter = 0;
    }
    
    function mint(address to) public onlyOwner {
        _safeMint(to, _tokenCounter);
        _tokenCounter++;
    }
    
    function getCurrentToken() public view returns (uint256) {
        return _tokenCounter;
    }
}`;
  };

  const generateMockFrontend = () => {
    return `import { useContract, useContractWrite } from 'wagmi';

const contractConfig = {
  address: '0x...',
  abi: [...],
};

export function App() {
  const { write: mint } = useContractWrite({
    ...contractConfig,
    functionName: 'mint',
  });

  return (
    <div>
      <h1>My Crypto App</h1>
      <button onClick={() => mint?.()}>
        Mint NFT
      </button>
    </div>
  );
}`;
  };

  return {
    generateCode,
    isGenerating
  };
};