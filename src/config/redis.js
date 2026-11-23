const redis=require('redis');

const redisClient=redis.createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'redis-18879.crce182.ap-south-1-1.ec2.cloud.redislabs.com',
        port: 18879
    }
});

module.exports=redisClient;