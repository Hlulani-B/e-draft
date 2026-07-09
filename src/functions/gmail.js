class GmailService {
 encodeEmail(to, subject, message) {
  const email = `To: ${to}\r\nSubject: ${subject}\r\n\r\n${message}`;

  const utf8Bytes = new TextEncoder().encode(email);
  const binary = String.fromCharCode(...utf8Bytes);

  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

  async sendEmail(accessToken, to, subject, message) {
    const raw = this.encodeEmail(to, subject, message);

    const res = await fetch('https://www.googleapis.com/gmail/v1/users/me/messages/send', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ raw }),
    });

    const data = await res.json();

    if (data.error) {
      console.log(data.error);
      return { success: false, error: data.error };
    }

    return { success: true, data };
  }
}

export default GmailService;