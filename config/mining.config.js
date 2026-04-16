module.exports = {
    pool: {
        url: 'stratum+tcp://pool.example.com:3333', // Your mining pool URL
        user: 'your_wallet_address', // Your wallet address
        password: 'x' // Pool password, if required
    },
    mining: {
        algorithm: 'ethash', // Algorithm to use
        threads: 2, // Number of threads
        intensity: 100 // Mining intensity
    }
};