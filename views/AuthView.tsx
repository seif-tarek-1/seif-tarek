
import React, { useState } from 'react';
import { SendIcon } from '../components/icons';

interface AuthViewProps {
    onLogin: () => void;
}

export const AuthView: React.FC<AuthViewProps> = ({ onLogin }) => {
    const [isLogin, setIsLogin] = useState(true);

    const AuthForm: React.FC = () => {
        return (
            <form onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
                <h1 className="text-4xl font-bold mb-2 text-center text-white">{isLogin ? 'Welcome Back!' : 'Create Account'}</h1>
                <p className="text-center text-text-dark mb-8">{isLogin ? 'Sign in to continue to FlowChat' : 'Join FlowChat today'}</p>
                {!isLogin && (
                    <div className="mb-4">
                        <label className="block text-text-dark text-sm font-bold mb-2" htmlFor="username">
                            Username
                        </label>
                        <input className="shadow appearance-none border rounded w-full py-3 px-4 bg-dark-accent border-dark-secondary text-text-light leading-tight focus:outline-none focus:shadow-outline focus:border-brand-blue" id="username" type="text" placeholder="Username" />
                    </div>
                )}
                <div className="mb-4">
                    <label className="block text-text-dark text-sm font-bold mb-2" htmlFor="email">
                        Email
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-3 px-4 bg-dark-accent border-dark-secondary text-text-light leading-tight focus:outline-none focus:shadow-outline focus:border-brand-blue" id="email" type="email" placeholder="Email" />
                </div>
                <div className="mb-6">
                    <label className="block text-text-dark text-sm font-bold mb-2" htmlFor="password">
                        Password
                    </label>
                    <input className="shadow appearance-none border rounded w-full py-3 px-4 bg-dark-accent border-dark-secondary text-text-light mb-3 leading-tight focus:outline-none focus:shadow-outline focus:border-brand-blue" id="password" type="password" placeholder="******************" />
                </div>
                <div className="flex items-center justify-between">
                    <button className="bg-brand-blue hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full focus:outline-none focus:shadow-outline w-full flex items-center justify-center" type="submit">
                        {isLogin ? 'Log In' : 'Sign Up'}
                        <SendIcon className="w-5 h-5 ml-2 transform -rotate-45" />
                    </button>
                </div>
                 <div className="text-center mt-6">
                    <button
                        type="button"
                        onClick={() => setIsLogin(!isLogin)}
                        className="inline-block align-baseline font-bold text-sm text-brand-blue hover:text-blue-400"
                    >
                        {isLogin ? "Don't have an account? Sign Up" : 'Already have an account? Log In'}
                    </button>
                </div>
            </form>
        );
    };

    return (
        <div className="flex items-center justify-center h-full w-full bg-dark-bg">
            <div className="w-full max-w-md bg-dark-primary p-8 rounded-lg shadow-2xl">
                <AuthForm />
            </div>
        </div>
    );
};
