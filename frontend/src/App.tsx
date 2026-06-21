import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import routes from './routes'
import { useAuth } from './context/AuthContext'
import Sidebar from './components/Sidebar';

function App() {
    const { isLoggedIn } = useAuth();

    return (
        <>
            <BrowserRouter>
                <div className="flex h-screen">
                    { isLoggedIn && <Sidebar/> }
                    <div className={`${isLoggedIn ? 'flex-1' : 'w-full'} p-6 overflow-auto`}>
                        <Routes>
                            {routes.map((route, index) => {
                                return (
                                    <Route key={index} path={route.path} element={ <route.component mode={route.mode}/> }/>
                                );
                            })}
                        </Routes>
                    </div>
                </div>
            </BrowserRouter>
        </>
    )
}

export default App