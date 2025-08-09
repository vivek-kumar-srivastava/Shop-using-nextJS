'use client'
import { Provider } from 'react-redux';
import appStore from './store';

const Providerr = ({ children }) => {
  return (
    <Provider store={appStore}>
        {children}
    </Provider>
  );
};

export default Providerr;