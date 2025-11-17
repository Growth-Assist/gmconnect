import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { Layout } from '@/components/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { prisma } from '@/lib/prisma'
import { CheckCircle, XCircle, Shield } from 'lucide-react'
import { MemberActions } from '@/components/admin/MemberActions'

async function getMembers() {
  return await prisma.profile.findMany({
    include: {
      user: true,
    },
    orderBy: { createdAt: 'desc' },
  })
}

export default async function AdminMembersPage() {
  const session = await getServerSession(authOptions)
  if (!session) {
    redirect('/auth/signin')
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: { adminUser: true },
  })

  if (!user?.adminUser) {
    redirect('/dashboard')
  }

  const members = await getMembers()

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-heading font-bold text-text-base mb-2">Member Management</h1>
          <p className="text-gray-600">Approve, block, and manage member profiles</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Members ({members.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-semibold text-text-base">Business</th>
                    <th className="text-left py-3 px-4 font-semibold text-text-base">Industry</th>
                    <th className="text-left py-3 px-4 font-semibold text-text-base">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-text-base">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((member) => (
                    <tr key={member.id} className="border-b hover:bg-background-light">
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium text-text-base">{member.businessName}</p>
                          <p className="text-sm text-gray-600">{member.user.email}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-gray-600">{member.industry}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          {member.isApproved ? (
                            <span className="flex items-center space-x-1 text-green-600">
                              <CheckCircle className="w-4 h-4" />
                              <span className="text-sm">Approved</span>
                            </span>
                          ) : (
                            <span className="flex items-center space-x-1 text-yellow-600">
                              <Shield className="w-4 h-4" />
                              <span className="text-sm">Pending</span>
                            </span>
                          )}
                          {member.isBlocked && (
                            <span className="flex items-center space-x-1 text-red-600">
                              <XCircle className="w-4 h-4" />
                              <span className="text-sm">Blocked</span>
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <MemberActions member={member} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}

