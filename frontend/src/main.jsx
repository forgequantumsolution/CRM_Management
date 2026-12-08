import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { StyleProvider } from '@ant-design/cssinjs'
import { App as AntApp, ConfigProvider } from 'antd'
import enGB from 'antd/locale/en_GB'
import dayjs from 'dayjs'
import 'dayjs/locale/en-gb'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { UIProvider } from './context/UIContext.jsx'
import { antdTheme } from './theme/antdTheme'

dayjs.locale('en-gb')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* `layer` puts antd styles in @layer antd so Tailwind utilities can override them (see index.css). */}
    <StyleProvider layer>
      <ConfigProvider theme={antdTheme} locale={enGB}>
        <AntApp>
          <BrowserRouter>
            <AuthProvider>
              <UIProvider>
                <App />
              </UIProvider>
            </AuthProvider>
          </BrowserRouter>
        </AntApp>
      </ConfigProvider>
    </StyleProvider>
  </StrictMode>,
)
