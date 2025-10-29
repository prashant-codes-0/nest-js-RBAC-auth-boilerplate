// Simple test script to verify auth endpoints
// Run with: node test-auth.js (after starting the server)

const baseUrl = 'http://localhost:3000';

async function testAuth() {
  console.log('🧪 Testing NestJS Auth API...\n');

  try {
    // Test 1: Signup
    console.log('1. Testing signup...');
    const signupResponse = await fetch(`${baseUrl}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'password123',
        name: 'Test User',
        role: 'user'
      })
    });
    
    if (signupResponse.ok) {
      const signupData = await signupResponse.json();
      console.log('✅ Signup successful');
      console.log('Token:', signupData.access_token.substring(0, 20) + '...');
    } else {
      console.log('❌ Signup failed:', await signupResponse.text());
    }

    // Test 2: Login
    console.log('\n2. Testing login...');
    const loginResponse = await fetch(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'password123'
      })
    });

    let token = '';
    if (loginResponse.ok) {
      const loginData = await loginResponse.json();
      token = loginData.access_token;
      console.log('✅ Login successful');
      console.log('User:', loginData.user.name, '(' + loginData.user.role + ')');
    } else {
      console.log('❌ Login failed:', await loginResponse.text());
      return;
    }

    // Test 3: Protected route
    console.log('\n3. Testing protected route...');
    const profileResponse = await fetch(`${baseUrl}/auth/profile`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (profileResponse.ok) {
      const profileData = await profileResponse.json();
      console.log('✅ Profile access successful');
      console.log('Profile:', profileData.name, profileData.email);
    } else {
      console.log('❌ Profile access failed:', await profileResponse.text());
    }

    // Test 4: Admin route (should fail for regular user)
    console.log('\n4. Testing admin route (should fail)...');
    const adminResponse = await fetch(`${baseUrl}/auth/admin-only`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (adminResponse.ok) {
      console.log('❌ Admin access should have failed');
    } else {
      console.log('✅ Admin access correctly denied (403 expected)');
    }

    console.log('\n🎉 All tests completed!');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.log('\n💡 Make sure the server is running: npm run start:dev');
  }
}

testAuth();