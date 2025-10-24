'use client';

import React, { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { RequireRole } from '@/components/common/RBAC';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Settings, 
  User, 
  CreditCard, 
  Bell, 
  Shield,
  Save,
  Key,
  Mail,
  Phone
} from 'lucide-react';

export default function SettingsPage() {
  const [profileData, setProfileData] = useState({
    name: 'John Doe',
    email: 'owner@example.com',
    phone: '+91-9876543210',
    company: 'Smart PG Management',
  });

  const [paymentSettings, setPaymentSettings] = useState({
    razorpayKeyId: 'rzp_test_xxxxx',
    razorpayKeySecret: '••••••••••••••••',
    autoGenerateInvoices: true,
    invoiceReminderDays: 3,
    lateFeePercentage: 2,
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    paymentReminders: true,
    maintenanceAlerts: true,
    monthlyReports: true,
  });

  const handleSaveProfile = () => {
    console.log('Saving profile:', profileData);
    // In real app, make API call
  };

  const handleSavePaymentSettings = () => {
    console.log('Saving payment settings:', paymentSettings);
    // In real app, make API call
  };

  const handleSaveNotificationSettings = () => {
    console.log('Saving notification settings:', notificationSettings);
    // In real app, make API call
  };

  return (
    <RequireRole role="OWNER">
      <MainLayout>
        <div className="space-y-6">
          {/* Header */}
          <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-700 font-bold">Manage your account and application settings</p>
          </div>

          <Tabs defaultValue="profile" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 text-black font-bold bg-gradient-to-r from-gray-100 to-gray-200 p-1 rounded-xl shadow-lg">
              <TabsTrigger 
                value="profile"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white data-[state=active]:shadow-lg font-semibold transition-all duration-300"
              >
                Profile
              </TabsTrigger>
              <TabsTrigger 
                value="payments"
                className=" data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-blue-500 data-[state=active]:text-white data-[state=active]:shadow-lg font-semibold transition-all duration-300"
              >
                Payments
              </TabsTrigger>
              <TabsTrigger 
                value="notifications"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500 data-[state=active]:to-orange-500 data-[state=active]:text-white data-[state=active]:shadow-lg font-semibold transition-all duration-300"
              >
                Notifications
              </TabsTrigger>
              <TabsTrigger 
                value="security"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-500 data-[state=active]:to-pink-500 data-[state=active]:text-white data-[state=active]:shadow-lg font-semibold transition-all duration-300"
              >
                Security
              </TabsTrigger>
            </TabsList>

            {/* Profile Settings */}
            <TabsContent value="profile">
              <Card className="bg-white shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
                  <CardTitle className="flex items-center text-lg font-bold text-gray-900">
                    <div className="p-2 bg-blue-500 rounded-lg mr-3">
                      <User className="h-5 w-5 text-white" />
                    </div>
                    Profile Information
                  </CardTitle>
                  <CardDescription className="text-sm text-gray-600 font-semibold">
                    Update your personal information and contact details
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" className="text-gray-700 font-semibold">Full Name</Label>
                      <Input
                        id="name"
                        value={profileData.name}
                        onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                        className="text-black bg-gradient-to-r from-gray-50 to-blue-50 border-2 border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl font-medium transition-all duration-300"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-gray-700 font-semibold">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                        className=" text-black bg-gradient-to-r from-gray-50 to-blue-50 border-2 border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl font-medium transition-all duration-300"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-black font-semibold">Phone</Label>
                      <Input
                        id="phone"
                        value={profileData.phone}
                        onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                        className="text-black bg-gradient-to-r from-gray-50 to-blue-50 border-2 border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl font-medium transition-all duration-300"
                      />
                    </div>
                    <div>
                      <Label htmlFor="company" className="text-gray-700 font-semibold">Company</Label>
                      <Input
                        id="company"
                        value={profileData.company}
                        onChange={(e) => setProfileData({ ...profileData, company: e.target.value })}
                        className="text-black bg-gradient-to-r from-gray-50 to-blue-50 border-2 border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl font-medium transition-all duration-300"
                      />
                    </div>
                  </div>
                  <Button 
                    onClick={handleSaveProfile}
                    className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Save className="mr-2 h-4 w-4" />
                    Save Changes
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Payment Settings */}
            <TabsContent value="payments">
              <Card className="bg-white shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
                <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 rounded-t-lg">
                  <CardTitle className="flex items-center text-lg font-bold text-gray-900">
                    <div className="p-2 bg-green-500 rounded-lg mr-3">
                      <CreditCard className="h-5 w-5 text-white" />
                    </div>
                    Payment Settings
                  </CardTitle>
                  <CardDescription className="text-sm text-gray-600 font-semibold">
                    Configure payment gateway and billing settings
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h4 className="font-bold text-gray-900 text-lg">Razorpay Configuration</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="razorpayKeyId" className="text-gray-700 font-semibold">Razorpay Key ID</Label>
                        <Input
                          id="razorpayKeyId"
                          value={paymentSettings.razorpayKeyId}
                          onChange={(e) => setPaymentSettings({ ...paymentSettings, razorpayKeyId: e.target.value })}
                          className="bg-gradient-to-r from-gray-50 to-green-50 border-2 border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-xl font-medium transition-all duration-300"
                        />
                      </div>
                      <div>
                        <Label htmlFor="razorpayKeySecret" className="text-gray-700 font-semibold">Razorpay Key Secret</Label>
                        <Input
                          id="razorpayKeySecret"
                          type="password"
                          value={paymentSettings.razorpayKeySecret}
                          onChange={(e) => setPaymentSettings({ ...paymentSettings, razorpayKeySecret: e.target.value })}
                          className="bg-gradient-to-r from-gray-50 to-green-50 border-2 border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-xl font-medium transition-all duration-300"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-bold text-gray-900 text-lg">Billing Settings</h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="autoGenerate" className="text-gray-700 font-semibold">Auto-generate Invoices</Label>
                          <p className="text-sm text-gray-600 font-medium">Automatically generate monthly invoices</p>
                        </div>
                        <Switch
                          id="autoGenerate"
                          checked={paymentSettings.autoGenerateInvoices}
                          onCheckedChange={(checked) => setPaymentSettings({ ...paymentSettings, autoGenerateInvoices: checked })}
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="reminderDays" className="text-gray-700 font-semibold">Reminder Days</Label>
                          <Input
                            id="reminderDays"
                            type="number"
                            value={paymentSettings.invoiceReminderDays}
                            onChange={(e) => setPaymentSettings({ ...paymentSettings, invoiceReminderDays: Number(e.target.value) })}
                            className="bg-gradient-to-r from-gray-50 to-green-50 border-2 border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-xl font-medium transition-all duration-300"
                          />
                        </div>
                        <div>
                          <Label htmlFor="lateFee" className="text-gray-700 font-semibold">Late Fee (%)</Label>
                          <Input
                            id="lateFee"
                            type="number"
                            value={paymentSettings.lateFeePercentage}
                            onChange={(e) => setPaymentSettings({ ...paymentSettings, lateFeePercentage: Number(e.target.value) })}
                            className="bg-gradient-to-r from-gray-50 to-green-50 border-2 border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-xl font-medium transition-all duration-300"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <Button 
                    onClick={handleSavePaymentSettings}
                    className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Save className="mr-2 h-4 w-4" />
                    Save Payment Settings
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notification Settings */}
            <TabsContent value="notifications">
              <Card className="bg-white shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
                <CardHeader className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-t-lg">
                  <CardTitle className="flex items-center text-lg font-bold text-gray-900">
                    <div className="p-2 bg-yellow-500 rounded-lg mr-3">
                      <Bell className="h-5 w-5 text-white" />
                    </div>
                    Notification Preferences
                  </CardTitle>
                  <CardDescription className="text-sm text-gray-600 font-semibold">
                    Choose how you want to receive notifications
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="emailNotifications" className="text-gray-700 font-semibold">Email Notifications</Label>
                        <p className="text-sm text-gray-600 font-medium">Receive notifications via email</p>
                      </div>
                      <Switch
                        id="emailNotifications"
                        checked={notificationSettings.emailNotifications}
                        onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, emailNotifications: checked })}
                        className="data-[state=checked]:bg-green-600 data-[state=unchecked]:bg-red-500"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="smsNotifications" className="text-gray-700 font-semibold">SMS Notifications</Label>
                        <p className="text-sm text-gray-600 font-medium">Receive notifications via SMS</p>
                      </div>
                      <Switch
                        id="smsNotifications"
                        checked={notificationSettings.smsNotifications}
                        onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, smsNotifications: checked })}
                        className="data-[state=checked]:bg-green-600 data-[state=unchecked]:bg-red-500"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="paymentReminders" className="text-gray-700 font-semibold">Payment Reminders</Label>
                        <p className="text-sm text-gray-600 font-medium">Get reminded about due payments</p>
                      </div>
                      <Switch
                        id="paymentReminders"
                        checked={notificationSettings.paymentReminders}
                        onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, paymentReminders: checked })}
                        className="data-[state=checked]:bg-green-600 data-[state=unchecked]:bg-red-500"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="maintenanceAlerts" className="text-gray-700 font-semibold">Maintenance Alerts</Label>
                        <p className="text-sm text-gray-600 font-medium">Get notified about maintenance requests</p>
                      </div>
                      <Switch
                        id="maintenanceAlerts"
                        checked={notificationSettings.maintenanceAlerts}
                        onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, maintenanceAlerts: checked })}
                        className="data-[state=checked]:bg-green-600 data-[state=unchecked]:bg-red-500"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="monthlyReports" className="text-gray-700 font-semibold">Monthly Reports</Label>
                        <p className="text-sm text-gray-600 font-medium">Receive monthly performance reports</p>
                      </div>
                      <Switch
                        id="monthlyReports"
                        checked={notificationSettings.monthlyReports}
                        onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, monthlyReports: checked })}
                        className="data-[state=checked]:bg-green-600 data-[state=unchecked]:bg-red-500"
                      />
                    </div>
                  </div>

                  <Button 
                    onClick={handleSaveNotificationSettings}
                    className="bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Save className="mr-2 h-4 w-4" />
                    Save Notification Settings
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Security Settings */}
            <TabsContent value="security">
              <Card className="bg-white shadow-xl border-0 hover:shadow-2xl transition-all duration-300">
                <CardHeader className="bg-gradient-to-r from-red-50 to-pink-50 rounded-t-lg">
                  <CardTitle className="flex items-center text-lg font-bold text-gray-900">
                    <div className="p-2 bg-red-500 rounded-lg mr-3">
                      <Shield className="h-5 w-5 text-white" />
                    </div>
                    Security Settings
                  </CardTitle>
                  <CardDescription className="text-sm text-gray-600 font-semibold">
                    Manage your account security and privacy
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h4 className="font-bold text-gray-900 text-lg">Change Password</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="currentPassword" className="text-gray-700 font-semibold">Current Password</Label>
                        <Input 
                          id="currentPassword" 
                          type="password" 
                          className="bg-gradient-to-r from-gray-50 to-red-50 border-2 border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 rounded-xl font-medium transition-all duration-300"
                        />
                      </div>
                      <div>
                        <Label htmlFor="newPassword" className="text-gray-700 font-semibold">New Password</Label>
                        <Input 
                          id="newPassword" 
                          type="password" 
                          className="bg-gradient-to-r from-gray-50 to-red-50 border-2 border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 rounded-xl font-medium transition-all duration-300"
                        />
                      </div>
                      <div>
                        <Label htmlFor="confirmPassword" className="text-gray-700 font-semibold">Confirm Password</Label>
                        <Input 
                          id="confirmPassword" 
                          type="password" 
                          className="bg-gradient-to-r from-gray-50 to-red-50 border-2 border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 rounded-xl font-medium transition-all duration-300"
                        />
                      </div>
                    </div>
                    <Button 
                      className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <Key className="mr-2 h-4 w-4" />
                      Change Password
                    </Button>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-bold text-gray-900 text-lg">Two-Factor Authentication</h4>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="twoFactor" className="text-gray-700 font-semibold">Enable 2FA</Label>
                        <p className="text-sm text-gray-600 font-medium">Add an extra layer of security</p>
                      </div>
                      <Switch id="twoFactor"
                       className="data-[state=checked]:bg-green-600 data-[state=unchecked]:bg-red-500"
                       />

                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-bold text-gray-900 text-lg">Session Management</h4>
                    <div className="space-y-2">
                      <p className="text-sm text-gray-500">Active Sessions</p>
                      <div className="border rounded-lg p-3">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium">Current Session</p>
                            <p className="text-sm text-gray-500">Windows • Chrome • IP: 192.168.1.1</p>
                          </div>
                          <Button variant="outline" size="sm">End Session</Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </MainLayout>
    </RequireRole>
  );
}