const readline = require('readline');

// Function to check if a number is prime
function isPrime(num) {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;
  
  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
  }
  return true;
}

// Function to generate all primes up to N using Sieve of Eratosthenes
function generatePrimesUpToN(n) {
  if (n < 2) return [];
  
  const sieve = new Array(n + 1).fill(true);
  sieve[0] = sieve[1] = false;
  
  for (let i = 2; i * i <= n; i++) {
    if (sieve[i]) {
      for (let j = i * i; j <= n; j += i) {
        sieve[j] = false;
      }
    }
  }
  
  const primes = [];
  for (let i = 2; i <= n; i++) {
    if (sieve[i]) primes.push(i);
  }
  
  return primes;
}

// Function to display primes in formatted columns
function displayPrimes(primes) {
  if (primes.length === 0) {
    console.log('\nNo prime numbers found.');
    return;
  }
  
  console.log(`\n✓ Found ${primes.length} prime number(s):\n`);
  
  const itemsPerLine = 10;
  for (let i = 0; i < primes.length; i += itemsPerLine) {
    const row = primes.slice(i, i + itemsPerLine);
    console.log(row.map(p => String(p).padStart(5)).join(' '));
  }
  console.log();
}

// Main interactive function
async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  
  const question = (prompt) => {
    return new Promise((resolve) => {
      rl.question(prompt, (answer) => {
        resolve(answer);
      });
    });
  };
  
  console.log('╔════════════════════════════════════════╗');
  console.log('║   Prime Number Generator Up to N      ║');
  console.log('╚════════════════════════════════════════╝\n');
  
  let continueLoop = true;
  
  while (continueLoop) {
    const input = await question('Enter a positive integer N (or "exit" to quit): ');
    
    if (input.toLowerCase() === 'exit') {
      console.log('\n👋 Thank you for using Prime Number Generator!');
      continueLoop = false;
      break;
    }
    
    const n = parseInt(input, 10);
    
    if (isNaN(n) || n < 0) {
      console.log('❌ Please enter a valid positive integer.\n');
      continue;
    }
    
    console.log(`\n⏳ Generating primes up to ${n}...\n`);
    
    const startTime = Date.now();
    const primes = generatePrimesUpToN(n);
    const endTime = Date.now();
    
    displayPrimes(primes);
    
    // Statistics
    console.log(`📊 Statistics:`);
    console.log(`   Range: 2 to ${n}`);
    console.log(`   Total primes: ${primes.length}`);
    if (primes.length > 0) {
      console.log(`   First prime: ${primes[0]}`);
      console.log(`   Last prime: ${primes[primes.length - 1]}`);
    }
    console.log(`   Generation time: ${endTime - startTime}ms\n`);
  }
  
  rl.close();
}

// Run the application
main().catch(console.error);