import React from 'react';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

const ProviderCard = ({ name, model, icon, iconColor, status, priority, time, responseTime }) => {
    const getStatusBadge = (status) => {
        switch (status) {
            case 'Healthy': return <Badge variant="success" animate>Healthy</Badge>;
            case 'Degraded': return <Badge variant="warning" animate>Degraded</Badge>;
            case 'Down': return <Badge variant="error" animate>Down</Badge>;
            default: return <Badge variant="default" animate>Not Set</Badge>;
        }
    };

    const getResponseTimeColor = (time, status) => {
        if (status === 'Down' || time === 'Timeout') return 'text-red-600';
        if (parseInt(time) > 800) return 'text-yellow-600';
        return 'text-text-primary';
    };

    return (
        <div className="provider-card bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                        <div className={`w-12 h-12 ${iconColor} rounded-lg flex items-center justify-center`}>
                            <i className={`${icon} text-white text-xl`}></i>
                        </div>
                        <div>
                            <h3 className="text-base font-semibold text-text-primary">{name}</h3>
                            <p className="text-xs text-text-tertiary">{model}</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-1">
                        {getStatusBadge(status)}
                    </div>
                </div>

                <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-text-tertiary">API Key Status</span>
                        {status !== 'Not Set' ? (
                            <span className="text-sm font-medium text-green-600 flex items-center space-x-1">
                                <i className="fa-solid fa-circle-check text-xs"></i>
                                <span>Configured</span>
                            </span>
                        ) : (
                            <span className="text-sm font-medium text-gray-600 flex items-center space-x-1">
                                <i className="fa-solid fa-circle-xmark text-xs"></i>
                                <span>Not Set</span>
                            </span>
                        )}
                    </div>

                    <div className="flex items-center justify-between">
                        <span className="text-sm text-text-tertiary">Priority</span>
                        <span className="text-sm font-semibold text-text-primary">{priority}</span>
                    </div>

                    <div className="flex items-center justify-between">
                        <span className="text-sm text-text-tertiary">Last Check</span>
                        <span className="text-sm font-medium text-text-primary">{time}</span>
                    </div>

                    <div className="flex items-center justify-between">
                        <span className="text-sm text-text-tertiary">Response Time</span>
                        <span className={`text-sm font-medium ${getResponseTimeColor(responseTime, status)}`}>{responseTime}</span>
                    </div>
                </div>

                <div className="flex items-center space-x-2 pt-4 border-t border-gray-100">
                    <Button size="sm" className="flex-1 w-full">Configure</Button>
                    <Button size="sm" variant="white" className="w-9 px-0"><i className="fa-solid fa-ellipsis-vertical text-sm"></i></Button>
                </div>
            </div>
        </div>
    );
};

export default ProviderCard;
