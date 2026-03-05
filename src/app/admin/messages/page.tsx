import { getServerSession } from "next-auth";
import { authOptions } from "@/src/app/api/auth/[...nextauth]/route";
import { prisma } from "@/src/lib/prisma";
import { format } from "date-fns";
import { ContactMessage } from "@prisma/client";

export default async function MessagesPage() {
  const session = await getServerSession(authOptions);

  const messages = await prisma.contactMessage.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold">Contact Messages</h1>
          <p className="text-muted-foreground mt-1">Review inquiries from the website.</p>
        </div>
      </div>

      <div className="bg-card/50 border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-secondary/50 border-b border-border">
              <tr>
                <th scope="col" className="px-6 py-4 font-medium">Date</th>
                <th scope="col" className="px-6 py-4 font-medium">Name</th>
                <th scope="col" className="px-6 py-4 font-medium">Contact Details</th>
                <th scope="col" className="px-6 py-4 font-medium">Subject</th>
                <th scope="col" className="px-6 py-4 font-medium">Message</th>
              </tr>
            </thead>
            <tbody>
              {messages.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">
                    No messages received yet.
                  </td>
                </tr>
              ) : (
                messages.map((msg: ContactMessage) => (
                  <tr key={msg.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                    <td className="px-6 py-5 align-top whitespace-nowrap">
                      {format(new Date(msg.createdAt), "MMM d, yyyy")}
                      <br />
                      <span className="text-xs text-muted-foreground">
                        {format(new Date(msg.createdAt), "h:mm a")}
                      </span>
                    </td>
                    <td className="px-6 py-5 align-top font-medium whitespace-nowrap text-foreground">
                      {msg.name}
                    </td>
                    <td className="px-6 py-5 align-top whitespace-nowrap">
                      <div>
                        <a href={`mailto:${msg.email}`} className="text-primary hover:underline">
                          {msg.email}
                        </a>
                      </div>
                      {msg.phone && (
                        <div className="mt-1">
                          <a href={`tel:${msg.phone}`} className="text-muted-foreground hover:text-foreground">
                            {msg.phone}
                          </a>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-5 align-top font-medium text-foreground min-w-[200px]">
                      {msg.subject}
                    </td>
                    <td className="px-6 py-5 align-top text-muted-foreground min-w-[300px]">
                      <p className="whitespace-pre-wrap">{msg.message}</p>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
