"use client"

import { useParams } from 'next/navigation';
import React, { useEffect, useRef } from 'react'
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';

const Page = () => {

    const { roomid } = useParams();
    const containerRef = useRef<HTMLDivElement>(null);

    const myMeeting = async (element: HTMLDivElement) => {

        const appID = 1056579655;
        const serverSecret = "091bbcde57fcabebf8a982d6e58aaba7";
        const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(appID, serverSecret, roomid?.toString() || '', Date.now().toString(), 'Priyesh');

        const zp = ZegoUIKitPrebuilt.create(kitToken);

        zp.joinRoom({
            container: element,
            sharedLinks: [
                {
                    name: 'Personal link',
                    url:
                        window.location.protocol + '//' +
                        window.location.host + window.location.pathname +
                        '?roomID=' +
                        roomid,
                },
            ],
            scenario: {
                mode: ZegoUIKitPrebuilt.OneONoneCall,
            },
        });
    }

    useEffect(() => {
        if (!containerRef?.current) {
            console.log('object')
            return;
        }
        myMeeting(containerRef.current)
    }, [containerRef?.current])

    return (
        <div ref={containerRef} style={{ height: '100vh', width: '100vw' }} />
    )
}

export default Page
