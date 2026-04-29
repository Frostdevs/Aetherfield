import React from "react";

const Teamtable = () => {
  const team = [
    { name: "Eunji Park", title: "Founder", email: "e.park@aetherfield.com" },
    {
      name: "Al Gorithm",
      title: "Senior Systems Architect",
      email: "a.gorithm@aetherfield.com",
    },
    {
      name: "Cassandra Query",
      title: "Head of Data Platforms",
      email: "c.query@aetherfield.com",
    },
    {
      name: "Sue Logic",
      title: "Principal Software Engineer",
      email: "s.logic@aetherfield.com",
    },
    {
      name: "Dash Bordman",
      title: "Product Manager",
      email: "d.bordman@aetherfield.com",
    },
    {
      name: "Greta Watt",
      title: "Director of Climate Strategy",
      email: "g.watt@aetherfield.com",
    },
    {
      name: "Gail Force",
      title: "Environmental Risk Analyst",
      email: "g.force@aetherfield.com",
    },
    {
      name: "Polly Nation",
      title: "UX Designer",
      email: "p.nation@aetherfield.com",
    },
    {
      name: "Will O'Watt",
      title: "Clean Energy Solutions Manager",
      email: "w.owatt@aetherfield.com",
    },
    {
      name: "Lana Terra",
      title: "Earth Systems Research",
      email: "l.terra@aetherfield.com",
    },
    {
      name: "Ella Vation",
      title: "Earth Systems Researcher",
      email: "e.vation@aetherfield.com",
    },
    {
      name: "Phil Scope",
      title: "Lifecycle Assessment Lead",
      email: "p.scope@aetherfield.com",
    },
  ];

  return (
    <section className=" mt-10 w-full">
      <div className="">
        <table className=" w-full">
          <thead>
            <tr>
              <th>Name</th>
              <th>Title</th>
              <th>Contact</th>
            </tr>
          </thead>

          <tbody>
            {team.map((member, index) => (
              <tr key={index} className=" border-b-[#DBE0EC] border-b py-4">
                <td data-label="Name">{member.name}</td>
                <td data-label="Title">{member.title}</td>
                <td data-label="Contact">
                  <a href={`mailto:${member.email}`} className=" underline">{member.email}</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Teamtable;
