import { useState } from 'react';
import Header from '../components/Header';
import toast from 'react-hot-toast';
import { HiOutlineDownload, HiOutlineDocumentText, HiOutlineTable, HiOutlineCode } from 'react-icons/hi';

const Export = () => {
    const [exporting, setExporting] = useState(false);
    const [format, setFormat] = useState('csv');
    const [dateRange, setDateRange] = useState('30d');

    const handleExport = async () => {
        setExporting(true);
        // Simulate export
        setTimeout(() => {
            setExporting(false);
            toast.success(`Data exported as ${format.toUpperCase()}`);
        }, 2000);
    };

    const exportFormats = [
        { id: 'csv', label: 'CSV', icon: HiOutlineTable, desc: 'Spreadsheet compatible' },
        { id: 'json', label: 'JSON', icon: HiOutlineCode, desc: 'API & developer friendly' },
        { id: 'pdf', label: 'PDF', icon: HiOutlineDocumentText, desc: 'Print-ready report' },
    ];

    return (
        <div className="flex-1 min-h-screen bg-gradient-to-br from-light-cyan/20 via-white to-columbia-blue/10">
            <Header title="Export Data" subtitle="Download your analytics data" />

            <div className="p-8 max-w-3xl">
                {/* Format Selection */}
                <div className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-6 mb-6 animate-fade-in">
                    <h3 className="font-bold text-gunmetal mb-4">Export Format</h3>
                    <div className="grid grid-cols-3 gap-4">
                        {exportFormats.map((f) => (
                            <button
                                key={f.id}
                                onClick={() => setFormat(f.id)}
                                className={`flex flex-col items-center gap-3 p-6 rounded-xl border-2 transition-all duration-200 ${format === f.id
                                        ? 'border-gunmetal bg-light-cyan/20 shadow-sm'
                                        : 'border-columbia-blue/30 hover:border-cadet-gray'
                                    }`}
                            >
                                <f.icon className={`text-3xl ${format === f.id ? 'text-gunmetal' : 'text-cadet-gray'}`} />
                                <div className="text-center">
                                    <p className={`font-bold text-sm ${format === f.id ? 'text-gunmetal' : 'text-slate-gray'}`}>
                                        {f.label}
                                    </p>
                                    <p className="text-xs text-cadet-gray mt-0.5">{f.desc}</p>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Date Range */}
                <div className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-6 mb-6 animate-fade-in">
                    <h3 className="font-bold text-gunmetal mb-4">Date Range</h3>
                    <div className="flex gap-3">
                        {[
                            { id: '7d', label: 'Last 7 days' },
                            { id: '30d', label: 'Last 30 days' },
                            { id: '90d', label: 'Last 90 days' },
                            { id: 'all', label: 'All time' },
                        ].map((range) => (
                            <button
                                key={range.id}
                                onClick={() => setDateRange(range.id)}
                                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${dateRange === range.id
                                        ? 'bg-gunmetal text-white shadow-sm'
                                        : 'bg-light-cyan/30 text-slate-gray hover:bg-columbia-blue/20'
                                    }`}
                            >
                                {range.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Data Sections */}
                <div className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm p-6 mb-6 animate-fade-in">
                    <h3 className="font-bold text-gunmetal mb-4">Include Data</h3>
                    <div className="space-y-3">
                        {['Posts & engagement metrics', 'Follower growth data', 'Audience demographics', 'Top performing content', 'Notifications history'].map(
                            (item, i) => (
                                <label
                                    key={i}
                                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-light-cyan/20 transition-colors cursor-pointer"
                                >
                                    <input
                                        type="checkbox"
                                        defaultChecked
                                        className="w-4 h-4 rounded border-columbia-blue text-gunmetal focus:ring-columbia-blue"
                                    />
                                    <span className="text-sm text-gunmetal font-medium">{item}</span>
                                </label>
                            )
                        )}
                    </div>
                </div>

                {/* Export Button */}
                <button
                    onClick={handleExport}
                    disabled={exporting}
                    className="w-full py-4 bg-gunmetal text-white font-bold rounded-xl hover:bg-slate-gray transition-all duration-200 disabled:opacity-50 flex items-center justify-center gap-3 hover:shadow-lg hover:shadow-gunmetal/20"
                >
                    {exporting ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Exporting...
                        </>
                    ) : (
                        <>
                            <HiOutlineDownload className="text-xl" />
                            Export Data
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default Export;
