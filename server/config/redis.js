import Redis from 'ioredis';

let redis = null;

const connectRedis = () => {
    try {
        redis = new Redis(process.env.REDIS_URL, {
            maxRetriesPerRequest: 3,
            retryStrategy(times) {
                if (times > 3) {
                    console.warn('⚠️ Redis connection failed, running without cache');
                    return null;
                }
                return Math.min(times * 200, 2000);
            },
            lazyConnect: true,
        });

        redis.on('connect', () => console.log('✅ Redis Connected'));
        redis.on('error', (err) => console.warn('⚠️ Redis error:', err.message));

        redis.connect().catch(() => {
            console.warn('⚠️ Redis unavailable, running without cache');
            redis = null;
        });
    } catch (error) {
        console.warn('⚠️ Redis unavailable, running without cache');
        redis = null;
    }
};

export const getRedis = () => redis;
export default connectRedis;
