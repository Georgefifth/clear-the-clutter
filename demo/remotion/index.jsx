import React from 'react'
import { AbsoluteFill, Audio, Composition, registerRoot, Sequence, staticFile, useCurrentFrame, interpolate } from 'remotion'
import { ThemeRoot, FullBleedStage } from './kit/primitives.jsx'

const blue = '#324cda'
const cream = '#faf9f5'
const yellow = '#ffedaa'
const ink = '#191b24'
const theme = {bg:cream,ink,accent:blue,fontSans:'Display, sans-serif'}
const center = {alignItems:'center',justifyContent:'center',background:cream,gap:60}
function Letters({gap=130,mask=false,opacity=1}) {
  return <div style={{display:'flex',alignItems:'center',position:'relative',width:720,height:260,background:yellow,borderRadius:36,font:'bold 110px Arial'}}>
    <span style={{position:'absolute',left:85,color:blue}}>+</span>
    {['H','R','K'].map((letter,i)=><span key={letter} style={{position:'absolute',left:480+(i-1)*gap,transform:'translateX(-50%)',opacity:i===1?1:opacity}}>{letter}</span>)}
    {mask && <div style={{position:'absolute',left:425,top:42,width:110,height:176,background:ink,borderRadius:24}}/>}
  </div>
}

function Opening(){
  const frame=useCurrentFrame()
  return <AbsoluteFill style={center}>
    <div style={{fontSize:86,fontWeight:750,letterSpacing:-3}}>What can the class see?</div>
    <div style={{display:'flex',gap:56}}>
      {['Your laptop','The shared screen'].map((label,i)=><div key={label} style={{textAlign:'center',fontSize:44,fontWeight:600}}>
        <Letters gap={105} mask={!i && frame>23}/>
        <div style={{marginTop:35}}>{label}</div>
      </div>)}
    </div>
    <div style={{fontSize:47,color:blue,opacity:interpolate(frame,[70,86],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>A hand on your laptop leaves the projection unchanged.</div>
  </AbsoluteFill>
}

function Mechanics(){
  const frame=useCurrentFrame()
  const gap=interpolate(frame,[72,116],[92,170],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})
  return <AbsoluteFill style={center}>
    <div style={{fontSize:82,fontWeight:750,letterSpacing:-2}}>How the browser holds R still</div>
    <div style={{display:'flex',alignItems:'center',gap:70,fontSize:42}}>
      <div style={{display:'grid',gap:24}}>
        <strong style={{color:blue}}>Vite bundles the page</strong>
        <div>HTML holds the same letters.</div>
        <div>CSS positions the neighbors.</div>
        <div>JavaScript changes the view.</div>
      </div>
      <Letters gap={gap} opacity={frame>142 && frame<196?0:1}/>
    </div>
    <div style={{fontSize:42,color:blue}}>Display settings stay in memory. The lesson records no answers.</div>
  </AbsoluteFill>
}

function Lesson(){
  return <ThemeRoot theme={theme}>
    <style>{`@font-face{font-family:Display;src:url(${staticFile('display.woff2')});font-weight:200 800}`}</style>
    <Audio src={staticFile('voice-only.m4a')}/>
    <Sequence durationInFrames={168}><Opening/></Sequence>
    <Sequence from={168} durationInFrames={720}>
      <FullBleedStage videoSrc="live.mp4" zoomKeyframes={[{fromFrame:375,toFrame:515,scale:1.11,originX:38,originY:65}]}/>
    </Sequence>
    <Sequence from={888} durationInFrames={264}><Mechanics/></Sequence>
    <Sequence from={1152} durationInFrames={96}>
      <Sequence from={-720}><FullBleedStage videoSrc="live.mp4"/></Sequence>
    </Sequence>
    <Sequence from={1248}><AbsoluteFill style={{...center,background:yellow}}>
      <div style={{fontSize:98,fontWeight:800,letterSpacing:-4}}>Clear the Clutter</div>
      <div style={{color:blue,fontSize:56,fontWeight:650}}>clear-the-clutter-ten.vercel.app</div>
    </AbsoluteFill></Sequence>
  </ThemeRoot>
}
registerRoot(()=> <Composition id="Lesson" component={Lesson} durationInFrames={1320} fps={24} width={1920} height={1080}/>)
