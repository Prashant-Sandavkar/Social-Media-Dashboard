const LoadingSpinner = ({ size = 'md', text = 'Loading...' }) => {
    const sizes = {
        sm: 'w-6 h-6',
        md: 'w-10 h-10',
        lg: 'w-16 h-16',
    };

    return (
        <div className="flex flex-col items-center justify-center py-12 gap-4">
            <div className="relative">
                <div
                    className={`${sizes[size]} border-4 border-columbia-blue/30 border-t-columbia-blue rounded-full animate-spin`}
                />
                <div
                    className={`absolute inset-0 ${sizes[size]} border-4 border-transparent border-b-cadet-gray/20 rounded-full animate-spin`}
                    style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}
                />
            </div>
            {text && <p className="text-sm text-cadet-gray animate-pulse">{text}</p>}
        </div>
    );
};

export default LoadingSpinner;
