"use client";
import React, { useState } from 'react'
import dynamic from 'next/dynamic';

/**
 * 由于播放器sdk 内部有很多方法挂载在 window 上，所以需要将播放器组件放在客户端渲染
 */
const Player = dynamic(() => import('@/components/Player'), {
    ssr: false // This ensures the component is not SSR'd
});
const ImportPlayer = dynamic(() => import('@/components/ImportPlayer'), {
    ssr: false
});

export default function Page() {
  const [showImportExample, setShowImportExample] = useState(false);

  return (
    <>
      <button onClick={() => setShowImportExample(false)}>原有示例</button>
      <button onClick={() => setShowImportExample(true)}>import 示例</button>
      {showImportExample ? <ImportPlayer /> : <Player />}
    </>
  )
}
