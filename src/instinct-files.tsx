// Minimal local stand-in for the hosted "@instinct/files" kit, only for running this portfolio outside the hosted File.
import React from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom';
export { Routes, Route, Link, NavLink };
export function FileRouter({ children }: { children: React.ReactNode }) { return <BrowserRouter>{children}</BrowserRouter>; }
export function FileCard({ children, ...rest }: React.HTMLAttributes<HTMLDivElement>) { return <main className="file-card" {...rest}>{children}</main>; }
export function Header({ title, fact }: { title: string; fact?: string }) { return <header style={{ padding: '8px 0 24px', fontFamily: 'Georgia, serif' }}><h1 style={{ fontSize: 40, fontWeight: 400, margin: 0 }}>{title}</h1>{fact ? <p style={{ color: '#777', fontFamily: 'Arial, sans-serif', fontSize: 14 }}>{fact}</p> : null}</header>; }
