let cashedToken: string | null
let tokenExprirationTime = 0

export const getToken = async() =>
{
    const now = Date.now()

    if(cashedToken && now < tokenExprirationTime) return cashedToken

    const basicAouth = Buffer.from(`${process.env.ZOOM_CLIENT_ID}:${process.env.ZOOM_CLIENT_SECRET}`).toString('base64')
    
    const res = await fetch('https://zoom.us/oauth/token', 
    {
        method: 'POST',
        headers: 
        {
            'Authorization': `Basic ${basicAouth}`,
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
            grant_type: 'account_credentials',
            account_id: process.env.ACCOUNT_ID!
        })
    }) 

    if (!res.ok)
    {
        const errorText = await res.text()
        throw new Error(`Error get token Zoom (${res.status}): ${errorText}`);
    }

    const data = await res.json()
    cashedToken = data.access_token
    tokenExprirationTime = now + (data.exprires_in * 1000) - 60000
        
    return cashedToken
} 

export async function api(endpoin: string, options: RequestInit = {})
{
    const token = await getToken()
    const res = await fetch(`https://api.zoom.us/v2${endpoin}`, 
        {
            ...options,
            headers:
            {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
                ...options.headers
            },
        }
    )

    if(!res.ok)
    {
        const error = await res.json()
        throw new Error(error.message || `Zoom API error: ${res.status}`);
    }

    return res.json()
}

export async function getMyMeetings() {
  return api('/users/me/meetings?type=scheduled&page_size=300');
}

export async function getMeeting(meetingId: string) {
  return api(`/meetings/${meetingId}`);
}

export async function getMyRecordings() {
  return api('/users/me/recordings?page_size=300');
}

export async function createMeeting(data: {
  topic: string;
  start_time: string;
  duration: number;
  waiting_room?: boolean;
})
{
    return api('/users/me/meetings', {
    method: 'POST',
    body: JSON.stringify({
      topic: data.topic,
      type: 2,
      start_time: new Date(data.start_time).toISOString(),
      duration: data.duration,
      timezone: 'Europe/Moscow',
      settings: {
        // approval_type: 2,
        // registration_type: 1,
        waiting_room: data.waiting_room || false,
        join_before_host: true,
        auto_recording: 'cloud'
      },
    }),
  });
}

export async function registerAttendee(meetingId: string, attendee: {
  email: string;
  first_name: string;
  last_name: string;
})
{
    return api(`/meetings/${meetingId}/registrants`, {
        method: 'POST',
        body: JSON.stringify({
            email: attendee.email,
            first_name: attendee.first_name,
            last_name: attendee.last_name,
        }),
    })
}

export async function getMeetingRegistrants(meetingId: string) {
  return api(`/meetings/${meetingId}/registrants`);
}