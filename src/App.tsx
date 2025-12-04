import React, { useEffect, useState } from 'react';
import { Provider } from 'react-redux';
import { store } from './state/store';
import { getWidgetConfig } from './utils/config.utils';
import { WidgetConfig } from './domain/models';
import Widget from './ui/Widget';
import './styles/main.scss';

const App: React.FC = () => {
  const [config, setConfig] = useState<WidgetConfig | null>(null);

  useEffect(() => {
    const widgetConfig = getWidgetConfig();
    setConfig(widgetConfig);
  }, []);

  if (!config) {
    return (
      <div className="saiz-widget__loading">
        <div className="spinner" />
        <span>Initializing...</span>
      </div>
    );
  }

  return (
    <Provider store={store}>
      <Widget config={config} />
    </Provider>
  );
};

export default App;
