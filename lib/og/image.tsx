import { ImageResponse } from 'next/og'

import { loadPublicAsset } from '@/lib/og/load-asset'

export const ogSize = {
  width: 1200,
  height: 630,
}

export const ogContentType = 'image/png'

export type OgCard = {
  title: string
  kicker: string
}

function displayTitle(title: string) {
  return title.replace(/\s*\|\s*Water a Day\s*$/i, '').trim()
}

function titleSize(title: string) {
  if (title.length > 78) return 44
  if (title.length > 52) return 52
  if (title.length > 34) return 60
  return 68
}

function DropMark() {
  return (
    <svg width="34" height="46" viewBox="0 0 64 84" fill="none">
      <path
        d="M32 3C32 3 9 34.5 9 52.5C9 66.374 19.297 77.5 32 77.5C44.703 77.5 55 66.374 55 52.5C55 34.5 32 3 32 3Z"
        fill="#075985"
      />
      <path
        d="M18 58.5C22.2 68.4 29.4 73.2 40.5 73.2"
        stroke="#22D3EE"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function WaterVessel() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: 188,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          width: 156,
          height: 308,
          border: '4px solid #075985',
          borderRadius: '10px 10px 36px 36px',
          backgroundColor: '#E6F8FC',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'flex',
            width: '100%',
            height: '62%',
            backgroundColor: '#0EA5E9',
          }}
        />
      </div>
    </div>
  )
}

export async function renderOgImage({ title, kicker }: OgCard) {
  const heading = displayTitle(title)
  const [gabarito, figtree] = await Promise.all([
    loadPublicAsset('/fonts/Gabarito-Bold.ttf'),
    loadPublicAsset('/fonts/Figtree-SemiBold.ttf'),
  ])

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          backgroundColor: '#F5FBFC',
          color: '#071B2B',
        }}
      >
        <div
          style={{
            display: 'flex',
            width: 18,
            height: '100%',
            backgroundColor: '#0EA5E9',
          }}
        />
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            flex: 1,
            padding: '52px 64px 44px 56px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <DropMark />
              <div
                style={{
                  display: 'flex',
                  fontFamily: 'Gabarito',
                  fontSize: 30,
                  fontWeight: 700,
                  letterSpacing: -0.6,
                }}
              >
                Water a Day
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                fontFamily: 'Figtree',
                fontSize: 18,
                fontWeight: 600,
                letterSpacing: 2.4,
                textTransform: 'uppercase',
                color: '#075985',
              }}
            >
              {kicker}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 36,
            }}
          >
            <div
              style={{
                display: 'flex',
                flex: 1,
                fontFamily: 'Gabarito',
                fontSize: titleSize(heading),
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: -1.6,
                color: '#071B2B',
              }}
            >
              {heading}
            </div>
            <WaterVessel />
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontFamily: 'Figtree',
              fontSize: 22,
              fontWeight: 600,
              color: '#075985',
            }}
          >
            <div style={{ display: 'flex' }}>
              Daily hydration, made measurable
            </div>
            <div style={{ display: 'flex' }}>wateraday.com</div>
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        {
          name: 'Gabarito',
          data: gabarito,
          style: 'normal',
          weight: 700,
        },
        {
          name: 'Figtree',
          data: figtree,
          style: 'normal',
          weight: 600,
        },
      ],
    }
  )
}

