import { ethers } from 'ethers';
import { ensureMonadNetwork } from './wallet.service';

// Load contract artifacts
let MONOPOLY_ABI = null;
let MONOPOLY_CONTRACT_ADDRESS = null;

// Function to load contract artifacts
async function loadContractArtifacts() {
  try {
    // Use Vite-friendly URLs to reliably bundle JSON assets
    const addressUrl = new URL('../contract_data/Monopoly-address.json', import.meta.url);
    const abiUrl = new URL('../contract_data/Monopoly.json', import.meta.url);

    const addressResponse = await fetch(addressUrl);
    const addressData = await addressResponse.json();
    MONOPOLY_CONTRACT_ADDRESS = addressData.address;

    const abiResponse = await fetch(abiUrl);
    const abiData = await abiResponse.json();
    MONOPOLY_ABI = abiData.abi;

    console.log('Monopoly contract artifacts loaded successfully');
  } catch (error) {
    console.error('Error loading contract artifacts:', error);
    throw new Error('Failed to load contract artifacts. Please ensure the contract is deployed.');
  }
}

export async function setContractAddress(address) {
  MONOPOLY_CONTRACT_ADDRESS = address;
}

export async function getContractAddress() {
  return MONOPOLY_CONTRACT_ADDRESS;
}

export async function getMonopolyContract() {
  if (!window.ethereum) {
    throw new Error('MetaMask not available');
  }
  
  // Load contract artifacts if not already loaded
  if (!MONOPOLY_CONTRACT_ADDRESS || !MONOPOLY_ABI) {
    await loadContractArtifacts();
  }
  
  if (!MONOPOLY_CONTRACT_ADDRESS) {
    throw new Error('Contract address not set');
  }
  // Ensure we are on the expected network before creating the contract
  await ensureMonadNetwork();

  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  return new ethers.Contract(MONOPOLY_CONTRACT_ADDRESS, MONOPOLY_ABI, signer);
}

export async function startNewGame(playerCount) {
  try {
    const contract = await getMonopolyContract();
    
    // Always use getGameFee to compute the required value
    let totalFeeWei;
    if (contract.getGameFee) {
      totalFeeWei = await contract.getGameFee(playerCount);
    } else {
      // Fallback to 0.05 ether per player
      const feePerPlayer = ethers.parseEther('0.05');
      totalFeeWei = feePerPlayer * BigInt(playerCount);
    }
    
    console.log(`Starting new game with ${playerCount} players. Fee: ${ethers.formatEther(totalFeeWei)} MONAD`);
    
    const tx = await contract.startNewGame(playerCount, { value: totalFeeWei });
    const receipt = await tx.wait();
    
    console.log('Game started successfully! Transaction hash:', receipt.hash);
    
    return {
      success: true,
      transactionHash: receipt.hash,
      fee: ethers.formatEther(totalFeeWei)
    };
  } catch (error) {
    console.error('Error starting new game:', error);
    throw error;
  }
}

export async function getGameFee(playerCount) {
  try {
    const contract = await getMonopolyContract();
    if (contract.getGameFee) {
      const fee = await contract.getGameFee(playerCount);
      return ethers.formatEther(fee);
    }
    // Fallback to hardcoded calculation
    const feePerPlayer = ethers.parseEther('0.05');
    const totalFee = feePerPlayer * BigInt(playerCount);
    return ethers.formatEther(totalFee);
  } catch (error) {
    console.error('Error getting game fee:', error);
    // Fallback to hardcoded calculation
    const feePerPlayer = ethers.parseEther('0.05');
    const totalFee = feePerPlayer * BigInt(playerCount);
    return ethers.formatEther(totalFee);
  }
}

export async function checkCorrectFee(playerCount, sentAmount) {
  try {
    const contract = await getMonopolyContract();
    const isCorrect = await contract.isCorrectFee(playerCount, sentAmount);
    return isCorrect;
  } catch (error) {
    console.error('Error checking fee:', error);
    throw error;
  }
}

export async function getUserGameFees(userAddress) {
  try {
    const contract = await getMonopolyContract();
    const fees = await contract.gameFees(userAddress);
    return ethers.formatEther(fees);
  } catch (error) {
    console.error('Error getting user game fees:', error);
    throw error;
  }
} 